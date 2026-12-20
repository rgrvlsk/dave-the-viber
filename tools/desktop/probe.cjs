const {
    app,
    BrowserWindow,
    dialog,
    shell,
    systemPreferences,
  } = require("electron"),
  fs = require("fs"),
  os = require("os");
if (
  os.homedir() !== __dirname + "/home" ||
  process.env.T3CODE_HOME !== __dirname + "/home/t3"
)
  throw Error("isolation");
const record = {
  pid: process.pid,
  home: os.homedir(),
  electron: process.versions.electron,
  version: require("./bundle/package.json").version,
  events: [],
  blocked: [],
};
const save = () => fs.writeFileSync("result.json", JSON.stringify(record));
save();
app.setActivationPolicy("prohibited");
const { safeStorage } = require("electron"),
  vault = new Map();
safeStorage.isAsyncEncryptionAvailable = async () => false;
safeStorage.isEncryptionAvailable = () => true;
safeStorage.encryptString = (value) => {
  const key = require("crypto").randomBytes(32);
  vault.set(key.toString("hex"), value);
  return key;
};
safeStorage.decryptString = (key) => {
  const v = vault.get(key.toString("hex"));
  if (v === undefined) throw Error("unknown temporary key");
  return v;
};
app.setPath("home", os.homedir());
app.setPath("appData", os.homedir() + "/profile");
app.setAsDefaultProtocolClient = () => false;
app.setLoginItemSettings = () => {};
app.focus = () => {};
app.dock.show = async () => {};
shell.openExternal = async () => {};
systemPreferences.isTrustedAccessibilityClient = () => false;
dialog.showErrorBox = (title, body) => {
  record.error = title + " " + body.slice(0, 200);
  save();
};
dialog.showMessageBox = async () => {
  record.error = "Unexpected dialog";
  save();
  app.exit(1);
};
for (const method of [
  "show",
  "showInactive",
  "focus",
  "maximize",
  "moveTop",
  "restore",
])
  BrowserWindow.prototype[method] = function () {
    record.blocked.push(method);
    save();
  };
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
let busy = false;
app.on("browser-window-created", (_, w) => {
  for (const name of ["focus", "show", "blur"])
    w.on(name, () => {
      record.events.push([w.id, name]);
      save();
    });
  const wc = w.webContents;
  wc.openDevTools = () => {};
  wc.on("did-finish-load", async () => {
    const url = new URL(wc.getURL());
    record.origin = url.protocol + "//" + url.hostname;
    record.profile = app.getPath("userData");
    save();
    if (busy || url.hostname !== "app" || url.protocol !== "t3code:") return;
    busy = true;
    try {
      wc.setBackgroundThrottling(false);
      w.setContentSize(1280, 800);
      const js = (s) => wc.executeJavaScript(s);
      for (let i = 0; i < 60; i++) {
        await delay(200);
        const page = await js(
          '({bridge:!!window.desktopBridge,path:location.hash,title:document.title,theme:document.documentElement.dataset.themeId,ready:!!document.querySelector("[data-app-sidebar], [data-slot=sidebar], [data-chat-composer-stack]")})',
        );
        record.page = page;
        save();
        if (
          !page.bridge ||
          (!record.tank && (!page.ready || page.theme !== "dave-the-viber"))
        )
          continue;
        if (!record.tank) {
          record.tank = [];
          const readTank = () =>
            js(`(()=>{
        const footer=document.querySelector('[data-slot=sidebar-inner] [data-slot=sidebar-footer]')
        const list=footer.querySelector('[data-slot=sidebar-menu]')
        const sample=(el,pseudo)=>{const s=getComputedStyle(el,pseudo);return [s.animationName,s.animationDuration,s.animationPlayState,s.translate,s.backgroundPositionY]}
        return {hovered:footer.matches(':hover'),reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,fish:sample(footer,'::after'),bubbles:sample(list,'::before'),kelp:sample(list,'::after'),rect:footer.getBoundingClientRect().toJSON()}
      })()`);
          for (const mode of ["idle", "hover"]) {
            const { rect } = await readTank();
            if (mode === "hover")
              wc.sendInputEvent({
                type: "mouseMove",
                x: Math.round(rect.x + 20),
                y: Math.round(rect.y + 4),
              });
            for (let j = 0; j < 5; j++) {
              const frame = await readTank();
              record.tank.push({ mode, ...frame });
              const crop = await wc.capturePage(
                {
                  x: Math.round(rect.x),
                  y: Math.round(rect.y) - 56,
                  width: Math.floor(rect.width),
                  height: 70,
                },
                { stayHidden: true },
              );
              fs.writeFileSync(mode + j + ".png", crop.toPNG());
              await delay(320);
            }
          }
          save();
        }

        if (!page.path.includes("/settings/appearance")) {
          await js('location.hash="/settings/appearance";true');
          continue;
        }
        const selector = '[aria-label="Use the same right panel width in every thread"]';
        if (
          !(await js(
            "!!document.querySelector(" + JSON.stringify(selector) + ")",
          ))
        )
          continue;
        await js(
          "document.querySelector(" +
            JSON.stringify(selector) +
            ').scrollIntoView({block:"center",behavior:"instant"})',
        );
        await delay(900);
        record.control = await js(
          `(()=>{const el=document.querySelector('${selector}'),r=el.getBoundingClientRect(),s=getComputedStyle(el);return {role:el.getAttribute("role"),label:el.ariaLabel,checked:el.getAttribute("aria-checked"),disabled:el.disabled,rect:r.toJSON(),hit:el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),bg:s.backgroundColor,theme:document.documentElement.dataset.themeId,atlas:!!getComputedStyle(document.documentElement).getPropertyValue('--theme-background-image'),viewport:[innerWidth,innerHeight]}})()`,
        );
        break;
      }
      record.visible = w.isVisible();
      record.focused = w.isFocused();
      save();
      const im = await wc.capturePage(undefined, { stayHidden: true });
      record.image = im.getSize();
      fs.writeFileSync("appearance.png", im.toPNG());
      save();
    } catch (e) {
      record.error = String(e);
      save();
    }
    app.quit();
  });
});
setTimeout(() => {
  record.timeout = true;
  save();
  app.quit();
}, 18000);
require("./bundle/apps/desktop/dist-electron/boot.cjs");
