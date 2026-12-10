# Theme check after a T3 Code update

The update watcher (scheduled Haiku task "Dave the Viber: app update watch") found that T3 Code moved from OLD to NEW
and `tools/appwatch.py` flagged source changes that can touch the theme. Its JSON report is below this brief.

Goal: the installed theme works on NEW with no visible break and every new control in a sensible place. Then commit,
push and deploy. Roger authorized this flow without asking, with no Fable pass before the deploy (2026-12-08). Answer in Catalan, short, result first.

1. Read `AGENTS.md` (hard rules, testing, pitfalls) and `HANDOFF.md` (latest sections) first.
2. Triage each signal in the live app: built-in browser on http://127.0.0.1:3773, injector per AGENTS.md "Testing".
   `missing` hooks are breaks until shown otherwise. For each new control, find it on screen with the installed theme.
   Also eval `fx/sweep.js` (visit palette, pickers, a thread, settings, shelves, settled and draft states) and
   `fx/accentscan.js`: the source diff misses purely structural changes.
3. Nothing to fix: `python3 -I tools/appwatch.py "$PWD" --mark NEW`, add one dated line to `HANDOFF.md` (what you
   checked), commit only that file, push, done.
4. Fixes: edit `src2/`, build, run both validators, `fx/check.js` (0 invalid), light and dark identical, screenshots
   before/after of the changed area. Keep the owner design contracts. Commit only your files (other threads edit
   `src2/` at the same time; never stage `src2/sprites/facade_*.png` or anything you did not write), push `origin main`.
   Take the deploy lock (AGENTS.md "Build, validate, publish" step 3), then deploy per AGENTS.md "Publish locally"
   (this Mac, `localcheck.py` ok) and the Mac mini pair
   (`ssh rogerflix`, dated `*.bak-<date>` backups first with `cp -n` and an unused suffix (`ls` first: several deploys a day take b, c…), sha256 equal to the build). Then `--mark NEW` and a dated
   `HANDOFF.md` section (bug, cause, fix, checks, sizes).
5. Stop and ask Roger (AskUserQuestion) instead of deploying when a fix would change an owner design contract, drop a
   feature, or a check fails that you cannot fix. Never publish to a gallery.

Final report: what changed in the app, what you fixed (or "nothing to fix"), checks passed, commit hash and +/- lines,
deploy targets verified.
