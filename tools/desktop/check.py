"""Run Nightly offscreen and retain screenshots and measurements without its profile."""
import argparse
import hashlib
import json
from pathlib import Path
import platform
import plistlib
import re
import shutil
import socket
import struct
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
APP = Path("/Applications/T3 Code (Nightly).app/Contents")
CACHE = Path.home() / ".cache/dave-the-viber"
TMP = Path("/private/tmp")


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def electron_zip():
    info = APP / "Frameworks/Electron Framework.framework/Resources/Info.plist"
    version = plistlib.loads(info.read_bytes())["CFBundleVersion"]
    require(re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+", version), "Unknown Electron version")
    arch = {"arm64": "arm64", "x86_64": "x64"}[platform.machine()]
    name = f"electron-v{version}-darwin-{arch}.zip"
    base = f"https://github.com/electron/electron/releases/download/v{version}/"
    CACHE.mkdir(parents=True, exist_ok=True)
    archive = CACHE / name
    sums = subprocess.check_output(["curl", "-fsSL", base + "SHASUMS256.txt"], text=True)
    digest = next(line.split()[0] for line in sums.splitlines() if line.endswith(" *" + name))
    if not archive.exists():
        with tempfile.TemporaryDirectory(dir=CACHE) as scratch:
            download = Path(scratch) / name
            subprocess.run(["curl", "-fsSL", base + name, "-o", download], check=True)
            require(hashlib.sha256(download.read_bytes()).hexdigest() == digest, "Bad download")
            download.replace(archive)
    require(hashlib.sha256(archive.read_bytes()).hexdigest() == digest, "Bad Electron cache")
    return archive


def unpack(root):
    # Electron in development mode uses the app root as the backend cwd. An ASAR cannot be a cwd.
    archive = APP / "Resources/app.asar"
    with archive.open("rb") as source:
        _, header, _, size = struct.unpack("<4I", source.read(16))
        tree = json.loads(source.read(size))

        def extract(node, folder):
            for name, item in node["files"].items():
                require(name not in ("", ".", "..") and "/" not in name and "link" not in item,
                        "Unsupported ASAR entry")
                path = folder / name
                if "files" in item:
                    path.mkdir()
                    extract(item, path)
                elif item.get("unpacked"):
                    shutil.copy2(archive.with_suffix(".asar.unpacked") / path.relative_to(root), path)
                else:
                    source.seek(8 + header + int(item["offset"]))
                    path.write_bytes(source.read(item["size"]))
                    if item.get("executable"):
                        path.chmod(0o755)
        root.mkdir()
        extract(tree, root)


def prepare(version, theme):
    require(plistlib.loads((APP / "Info.plist").read_bytes())["CFBundleShortVersionString"] == version,
            "Installed Nightly changed")
    subprocess.run([sys.executable, "-I", HERE.parent / "localcheck.py", theme],
                   check=True, stdout=subprocess.DEVNULL)
    archive = electron_zip()
    folder = Path(tempfile.mkdtemp(prefix="dave-desktop-", dir=TMP))
    try:
        unpack(folder / "bundle")
        require(json.loads((folder / "bundle/package.json").read_text())["version"] == version,
                "Unexpected Nightly package")
        subprocess.run(["unzip", "-q", archive, "Electron.app/*", "-d", folder], check=True)
        for file in ("probe.cjs", "watch.swift"):
            shutil.copy2(HERE / file, folder)
        subprocess.run(["swiftc", "watch.swift", "-o", "watch"], cwd=folder, check=True)
        home = folder / "home"
        (home / "tmp").mkdir(parents=True)
        (home / "profile").mkdir()
        state = home / "t3/userdata"
        (state / "themes").mkdir(parents=True)
        for ext in ("json", "webp"):
            shutil.copy2(theme / ("dave-the-viber." + ext), state / "themes")
        (state / "settings.json").write_text(json.dumps({"defaultTheme": "dave-the-viber",
                                                       "defaultThemeSetAt": "2026-12-16T00:00:00.000Z"}))
        (state / "client-settings.json").write_text('{"onboardingCompletedAt":"2026-12-16T00:00:00.000Z"}')
        return folder
    except BaseException:
        shutil.rmtree(folder)
        raise


def verify(folder):
    require(folder.parent == TMP and folder.name.startswith("dave-desktop-") and
            not folder.is_symlink() and (folder / "probe.cjs").read_bytes() == (HERE / "probe.cjs").read_bytes(),
            "Invalid probe directory")
    focus = json.loads((folder / "focus.json").read_text())
    require(not focus["running"], "Probe still running")
    for name in ("home", "bundle", "Electron.app"):
        if (folder / name).exists():
            shutil.rmtree(folder / name)
    result = json.loads((folder / "result.json").read_text())
    require(result["pid"] == focus["pid"] and not focus["timeout"] and focus["samples"] > 0
            and not focus["frontHits"] and not focus["activations"] and focus["before"] == focus["after"]
            and not result["events"], "Focus changed or probe timed out")
    require(not result.get("error") and not result.get("timeout") and not result["visible"]
            and not result["focused"] and result["page"]["bridge"], "Desktop probe failed")
    control = result.get("control", {})
    require(control.get("role") == "switch" and control["hit"] and control["atlas"]
            and control["theme"] == "dave-the-viber" and (folder / "appearance.png").stat().st_size > 0,
            "Inspect Appearance and the shared panel width switch")
    for mode in ("idle", "hover"):
        frames = [f for f in result["tank"] if f["mode"] == mode]
        require(len(frames) == 5, "Incomplete tank capture")
        require(frames[-1]["hovered"] == (mode == "hover"), "Pointer state not reproduced")
        for part in ("fish", "bubbles", "kelp"):
            moved = len({tuple(f[part][3:]) for f in frames}) > 1
            require(moved != frames[0]["reduced"], f"Unexpected motion: {mode} {part}")
    print(result["version"], "shared panel width switch, tank and focus OK. Inspect the PNGs in", folder)


parser = argparse.ArgumentParser()
parser.add_argument("version")
parser.add_argument("--theme", type=Path, default=Path.home() / ".t3/userdata/themes")
args = parser.parse_args()
folder = prepare(args.version, args.theme)
print(folder, flush=True)
with socket.socket() as sock:
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]
(folder / "run.log").touch()
subprocess.run([folder / "watch", str(port)], cwd=folder, check=True, timeout=30)
verify(folder)
