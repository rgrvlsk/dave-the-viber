"""After a T3 Code update: does the theme need a look? Deterministic gate for the update watcher.

Usage:
  python3 -I tools/appwatch.py "$PWD"                  installed app vs the last checked version
  python3 -I tools/appwatch.py "$PWD" OLD NEW          two versions (back-tests), e.g. 0.1.15-nightly.20261207.5864
  python3 -I tools/appwatch.py "$PWD" --mark [VERSION] record VERSION (default: installed) as checked
  python3 -I tools/appwatch.py "$PWD" --launched VERSION record that a fix thread runs for VERSION ("pending" until --mark)

Prints one JSON object. verdict: "same" (no update), "pending" (a fix thread already runs for it), "clean" (update, nothing the theme hooks touches), "review"
(signals below; Astra Low reviews the update), "error". Signals, all from the app source (pingdotgg/t3code, tag
v<version>, blobless clone cached in ~/.cache/dave-the-viber/t3code):
  missing   theme hooks (data-* values, aria-labels, data-testids, class tokens in src2/*.css) present at OLD, gone at NEW
  controls  web UI lines adding or removing an aria-label, data-slot or data-testid (new buttons, renamed parts)
  tokens    lines in apps/web/src/index.css that define or use --contrast-*/--sidebar-*/--accent/--background tokens
State: .git/appwatch.json (per clone, never committed).
Back-test (2026-12-08): flags both updates that broke the theme (20261127->20261204 drinks menu and bill, 20261204->
20261207 hover tokens) and passes 0.1.15.5887->0.1.16.5901 as clean; small nightlies with any new control get flagged.
ponytail: a purely structural change (a new wrapper with no new aria-label/data-slot, like the 20261204 drinks grid)
reads "clean". Ceiling: such a nightly alone. Trigger to improve: a missed break; then also flag diff hunks in files
that render a theme hook.
"""
import json, os, plistlib, re, subprocess, sys

ROOT = sys.argv[1]
APP = "/Applications/T3 Code (Nightly).app/Contents/Info.plist"
CACHE = os.path.expanduser("~/.cache/dave-the-viber/t3code")
STATE = os.path.join(ROOT, ".git", "appwatch.json")
UI = ["apps/web/src", ":(exclude)*.test.*", ":(exclude)*.browser.*", ":(exclude)*.stories.*"]


def git(*args):
    return subprocess.run(["git", "-C", CACHE, *args], capture_output=True, text=True, check=True).stdout


def installed():
    with open(APP, "rb") as f:
        return plistlib.load(f)["CFBundleShortVersionString"]


def source():
    if not os.path.isdir(CACHE):
        os.makedirs(os.path.dirname(CACHE), exist_ok=True)
        subprocess.run(["git", "clone", "-q", "--filter=blob:none", "--no-checkout",
                        "https://github.com/pingdotgg/t3code.git", CACHE], check=True)
    else:
        git("fetch", "-q", "--tags", "origin")


def hooks():
    css = "".join(open(os.path.join(ROOT, "src2", n)).read() for n in ("core.css", "extras.css"))
    found = set()
    for m in re.finditer(r'\[(data-[\w-]+|aria-label|class)\s*([~^$*|]?=)\s*"?([^"\]]+?)"?\s*\]', css):
        name, op, value = m.groups()
        if name == "class" and op not in ("~=", "*="):
            continue
        if len(value) >= 4 and not value.startswith("{{"):
            found.add(value)
    return sorted(found)


def present(tag, words):
    pats = os.path.join(os.path.dirname(STATE), "appwatch-patterns.txt")
    with open(pats, "w") as f:
        f.write("\n".join(words) + "\n")
    out = subprocess.run(["git", "-C", CACHE, "grep", "-h", "-o", "-F", "-f", pats, tag, "--", "apps/web", "packages"],
                         capture_output=True, text=True).stdout
    return set(out.splitlines())


def compare(old, new):
    a, b = "v" + old, "v" + new
    words = hooks()
    had, has = present(a, words), present(b, words)
    missing = [w for w in words if w in had and w not in has]
    diff = git("diff", "-U0", a, b, "--", *UI)
    controls, tokens, file = [], [], ""
    for line in diff.splitlines():
        if line.startswith("+++ "):
            file = line[6:]
        elif line[:1] in "+-" and not line.startswith(("+++", "---")):
            text = line[1:].strip()
            if re.search(r'aria-label=|data-slot=|data-testid=', text):
                controls.append(f"{line[0]} {file}: {text[:140]}")
            if file.endswith("index.css") and re.search(r'--(contrast-|sidebar|accent|background|foreground)', text):
                tokens.append(f"{line[0]} {text[:140]}")
    review = bool(missing or controls or tokens)
    return {"old": old, "new": new, "verdict": "review" if review else "clean",
            "commits": len(git("rev-list", f"{a}..{b}", "--", "apps/web/src").split()),
            "missing": missing, "controls": controls[:60], "controlCount": len(controls), "tokens": tokens[:30]}


def main():
    args = sys.argv[2:]
    try:
        state = json.load(open(STATE)) if os.path.exists(STATE) else {}
        if args[:1] in (["--mark"], ["--launched"]):
            key = "checked" if args[0] == "--mark" else "launched"
            state[key] = args[1] if len(args) > 1 else installed()
            json.dump(state, open(STATE, "w"))
            print(json.dumps({"verdict": key, **state}))
            return
        if len(args) == 2:
            old, new = args
        else:
            new = installed()
            old = state.get("checked")
            if old is None:
                print(json.dumps({"verdict": "error", "reason": f"no {STATE}; run --mark with the last checked version"}))
                return
            if old == new:
                print(json.dumps({"verdict": "same", "old": old, "new": new}))
                return
            if state.get("launched") == new:
                print(json.dumps({"verdict": "pending", "old": old, "new": new}))
                return
        source()
        print(json.dumps(compare(old, new), indent=1, ensure_ascii=False))
    except Exception as e:  # the watcher must always get JSON back
        print(json.dumps({"verdict": "error", "reason": repr(e)[:400]}))


main()
