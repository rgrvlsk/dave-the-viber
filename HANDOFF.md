# Dave the Viber — handoff (2026-11-16)

T3 Code theme by Roger's request: a night sushi bar in pixel art, Dave-the-Diver mood (original art only).
Published and active as "Dave the Viber", **themeId `dave-the-viber`** (file `~/.t3/userdata/themes/dave-the-viber.json`).
Renamed from Pixel Sushi Rail (themeId, folder and repo `pixel-sushi-rail`) on 2026-11-17.
Fallbacks kept untouched: `pixel-sushi` (v1) and Roger's `status-edge` ("Minimalist color edges").
Folder: `/Users/roger/.t3/projects/dave-the-viber/` (call it `$D`). T3 Code project "Dave the Viber" (id `mcp:58b738ca-6192-4af5-a039-e107ef713625`) with scripts "Build + validate" and "Static server :8765". The old scratch path and `~/.t3/projects/pixel-sushi-rail` are symlinks to this folder.

## State
- Bill status inks + full-edition details popover (2026-11-27, Roger's MacBook screenshot + "color").
  (1) Local bill: PR state and check marks use the app's fixed palette (`text-emerald-600 dark:text-emerald-300/90`;
  closed red, merged violet, pending amber). In dark OS mode the 300s were 1.17:1 on the thermal paper. The bill now
  re-inks `--color-{emerald,red,violet,amber}-{600,300}` to its inks: 4.08-4.89:1 at the dark mode's 90% alpha.
  (2) Full: in a narrow window the Thread details card opens inside a `popover-popup` (`data-workspace-area=details`),
  and the menu-card rule re-inked it to brown ink on the navy board. That popup is now excluded
  (`[data-slot=popover-popup]:not([data-workspace-area])`); other popovers (checks) keep the cream card. Paid by
  dropping `dialog-popup`/`alert-dialog-popup` from the `border-radius: 0` `:is()`, already matched by
  `[data-slot$=popup]`. Local's own popover rule (`:has([data-thread-details-panel])`) still drops the border.
  Sizes: full 49,967 (33 free), lite 14,690, local 83,274. Validators ok (local is over the gallery limit by
  design); localcheck ok; check.js on local 176 rules, 0 invalid, l3Lost 0. Live, Mac mini browser: bill marks in
  light and dark, wide and 1000 px popover. Not checked: the desktop app window, the IBM 3270 font (MacBook only).
  The MacBook's 21 unpushed commits came here as branch `macbook/main` (pushed from the MacBook over ssh).
- LOCAL EDITION, BRANCHO SUSHI (2026-11-23, PUBLISHED on this Mac with the kitchen below; Mac mini not updated).
  Roger named the restaurant (Fable's proposals: Vibancho, Brancho, Tokencho, Basho, Agentcho) and asked for the sign in
  place of the app's logo, with a small f.k.a. T3 Code, and for the night view to leave the sidebar top (the landscape
  is in the new-thread picture). Local only: the sidebar's top bar is the chat header's beam with the sign (47x26 art,
  2x, indigo board, BRANCHO cream, SUSHI gold between two fish, F.K.A. T3 CODE in a 3x5 micro font; 5.0-8.0:1) as a
  layer of the bar at the link's x (L+40 px web, L+20 px desktop); the link stays, text hidden, 94 px wide. The night
  rule and its desktop shift are /*data*/ (full, lite unchanged). The night left the atlas; `pack` now widens the atlas
  to fit the widest single sprite (320 px). Checks: check.js 0 invalid; atlascheck a = HEAD a (0 px), b differs only
  in fractional cells that already failed (a vs b 1,655 px, was 2,045); localcheck ok. Desktop-app layout of the sign
  is computed, not seen.
- LOCAL EDITION, THE KITCHEN REACTS (2026-11-23, built and checked, published with the sign above; local-only, full and lite
  byte-identical, full still 49,996). Chosen by Roger after 4 mockup rounds and a 3-round council (Fable, Astra);
  mocks in the session scratchpad. All rules sit in one `/*bg*/` section of `extras.css` ("Local edition: the kitchen
  reacts") plus three inline `/*bg*/` layers (noren, lane ::before, lane ::after). Local 49,430 chars (50,012 with the sign).
  - One switch: `html:has([data-testid="sidebar-working-header"])`. Fact (app bundle): the plate is pushed only
    `if (working.length > 0)`, so it holds with the shelf collapsed. Working: chochin over Dave lit, stepped cream
    cone, glint on the counter lip, noren slits and fringe glow (`noren_lit` overlay), the hut in the new-thread
    picture opens (`harbour_dark` covers it while idle, `clamp(0px, var(--sk-shut) * 1000px, 184px)`).
  - Attention (the bubble selector): the service bell on the counter rings (brass, ding strokes, "!" tag).
  - New thread (`[data-chat-composer-stack] h1::before`, 660x288, ≥ 1024x760 window): our bar seen from the quay,
    framed, on a sill with a fish crate. `harbour.png` (320x107) and `harbour_dark.png` are pixelated original
    generated art, in the atlas; their palette is their own colours (`own()` in sprites2.py). Both moons use the
    header moon's ramp (NIGHT_P g #f0cc90, m #e4b460).
  - Lantern, cone, bell, glint and noren glow are data: URIs (1.7k chars): they sit in window-high boxes, where atlas
    neighbours would show. Lamp, bell and glint hide with Dave (`--sk-d`, now on `.chat-composer-lane`, and `--sk-k`,
    the same rule measured on the conversation area). The area isolates so its `::after` paints over its background.
  - J: `relayer` writes `var(--theme-background-image, none)` for background layers (31), so gradients and data:
    layers survive until the app sets the image after first paint; masks keep no fallback (a `none` mask shows its box).
  - Checks: check.js 0 invalid (439 blocks), rows 0 bad; cmp.js full before/after 0 diff (2,684 elements, the
    `--sk-d` move); atlascheck new = HEAD (0 px both editions; HEAD's own a/b diff at zoom .5 is 2,045 px, fractional
    cells); light = dark on the new-thread page except the sidebar's 1 px edge and the caret; 1024x768: hero fits,
    lamp/bell/glint hidden with Dave; image unset: gradient and data: layers stay.
  - Not done: idle CPU trace; window view B (mocked, pure-CSS gate proven, deferred); publish on the Mac mini.
- LOCAL EDITION, COLUMN ATLAS (2026-11-23, PUBLISHED on this Mac, main 8fa32ab; Mac mini still on full): 23 of full's 28 sprites (30 uses; 4
  sprites before) now come from the theme image, as plain background or mask layers. `out2/local/dave-the-viber.webp` is a column
  atlas (640×2290, 3.3 KB): one sprite per row band at x = 0, 80 empty rows between, strips tiled across the width. The
  build rewrites each `{{token}} <position> / <size>` layer for local (`relayer` in `tools/build2.py`, plan in
  `ATLAS_PLAN`); the sources have no `/*bg*/` alternative left except the chef mask. Local 45,908 chars, data: URIs
  806 (was 5,517); full and lite byte-identical. This also removes the noren's 4080 px ceiling and fixes a bug of
  3f26324: local did not define `--sk-foot`, so the closed settled-shelf rod (core.css `var(--sk-foot) 0 20px`) lost
  its whole background. Proof (Chrome 152, DPR 2, motion frozen): live app full vs local 0 differing pixels (control
  without the image 541,012; full vs full 0); `tools/atlascheck.py` page, 66 cells built by the build's own
  `relayer` at several box sizes and sub-pixel offsets: 0, except a koi cell of fractional size made to fail.
  check.js 0 invalid, 130 = 130 rules. Rule found: pixels match when the layer's y offset is a whole number of device
  pixels (Chromium snaps a positive offset, not the atlas's negative one); x and the sprite at the origin (drinks)
  always match. Still data: status atlas and approval (1.5x in the bubble: differs at half device pixels), wall and
  seigaiha (`repeat` in window-high boxes: would need pre-tiled rows and a height ceiling), bubbles (`repeat-y`).
  Known limit: at 1x (emulated with `zoom: .5`) the koi sign (21 px in a 64 px box) sits on a half pixel and differs
  from full; everything else in the harness matched except boxes of fractional width.
  Roger accepted (2026-11-23) that atlas sprites may shift by 1 device pixel under page zoom, fractional box
  sizes or a row mid-slide (Astra measured it, e.g. drinks at 333.25 px wide: 264 px; zoom 75 %: clip 120 px).
  Integration checks: local 45,930 chars incl. the `/*atlas <sha12>*/` stamp; harness 66 cells 0 px; live full vs
  local 0 px (caret hidden); published local vs injected full differs only by ±1/255 dithering in the chat area.
  Publish check: `tools/localcheck.py <themes dir>`. Council: Sol (sparse atlas, 26 of 28), Fable (this column atlas),
  Astra (refuted equivalence under zoom/fractions; 7 MiB RGBA for Sol's 640×2883, Fable's 640×2290 ≈ 5.6 MiB).
  The previous entry (4 sprites by border-image) is superseded; only the chef keeps a mask-box-image.
- LOCAL EDITION (2026-11-23): T3 Code now allows 100,000 chars of theme CSS and one theme background image
  (`themes/<themeId>.webp|png|jpg`, ≤ 16 MB, exposed as `--theme-background-image: url("blob:…")` on `<html>`). The
  galleries still cap CSS at 50,000 (t3skins.dev) and do not carry the image. The build now writes `out2/local.css` and the copy-ready pair `out2/local/dave-the-viber.{json,webp}`:
  full, with noren, Working-shelf bracket, chef mask and spindle foot cut from that image (40×44) by
  `border-image` slices. 49,623 chars (full 49,996). Proof: live app full vs local 0 differing pixels (2x, motion
  frozen; control without the image differs); bracket, chef and foot in an isolated page with the app's boxes and
  `image-rendering: pixelated`: 0 differing pixels each; check.js 0 invalid, 130 rules. Not migrated (each would
  change pixels): drinks (3x, centred to a half pixel), specials (border-bottom), night (sidebar width changes the
  centred tiling phase), the aquarium and fish (several layers per box), wall/beam/seigaiha (2-D tiles), peg,
  status atlas. Research: `image()`/`#xywh` unsupported, `object-view-box` ignores `::before` content,
  `mask-composite` cannot union two cropped sprites.
- PUBLIC on t3skins.dev (2026-11-22, Roger approved): https://www.t3skins.dev/skins/dave-the-viber, full edition of
  c916a6f (49,996 chars; 50,356 UTF-8 bytes accepted). Served `skin.json` equals `out2/full.json` key by key.
  Re-uploaded the same day with author `rgrvlsk` (Roger; the gallery cannot edit an author, so delete + upload; the
  first entry's 2 likes were lost). Description carries "not affiliated with MINTROCKET or NEXON"; README says the same. The
  private manage link (only way to delete it or change its background image) is in
  `private/t3skins-manage-link.txt` (mode 600; `/private/` is ignored via `.git/info/exclude`, local to this
  clone). Never commit it, never `git add -f` it. The gallery has no way to
  update the CSS of a published skin; a new version means a new upload (and deleting the old one via that link).
  t3themes.com: PR SunkenInTime/t3-themes#114 (2026-11-22, from fork rgrvlsk/t3-themes) adds the LITE edition as
  `themes/dave-the-viber.json` (their vendored CSS limit is 20,000; the app allows 100,000). Themes with CSS need
  manual review. Issue #115 asks them to raise the limit; when it lands, replace with full via a new PR. Pre-publish checks: check.js 0 invalid on the live app (live sheet == build),
  light == dark except the known 2 px sidebar edge, scan.js only false positives on the wood (pixcheck 5.29:1),
  Fable Medium pass "ship". Not rerun: question UI, Mac mini demo states (unchanged since their own checks).
- The Working rail fix (50dffed on the Mac mini clone `~/dave-the-viber`, never pushed) was installed on the MacBook
  on 2026-11-20 but missing from origin; it landed as c916a6f on 2026-11-22.
- Working rail back, without its 1 px gap (2026-11-20, Roger: "el riell … ha tornat al cordill", then "arregla gap
  1px"). d4e141a removed the core twine `::before` that gave the rail its `top: 0`, so the rail was 0 px tall and the
  row's twine background showed. Since 60ce1f2 a 1 px wall line also crossed the rail between Working rows: rows
  have `content-visibility: auto`, which clips paint to the row, so the rail's `bottom: -2px` never reached the next
  row. Now Working rows drop only the twine background and keep core's 4 px overlap, the rail spans it (`top: 0;
  bottom: 0`), and the last row drops the overlap (its bracket stays put) and starts its rail at 3 px, where the row
  above's rail and shade end, so its undropped shade (`3px 0`) does not double. Pixel-sampled: rail continuous at
  each junction, shade single; one-row case covered by the plate's rail. Working cards now show their 3 px paper
  shadow like other tickets. check.js 130 = 130 rules, 0 invalid. Full 49,996 (4 left).
  Open: (1) the plate's rail shade (`bottom: -5px`, 3px 3px) doubles the first row's shade for 4 px (since 60ce1f2);
  (2) a Working-shelf row in Approval (the app puts read approvals there) uses its `::before` for the bubble, so that
  row shows no rail (before d4e141a it showed twine).
- Drag carries the paper only (2026-11-19, Roger: dragging a ticket should move only the card, not the twine and
  peg, and keep its look). The dragged row (dnd-kit: `.z-20` + inline transform) drops its twine (row background)
  and peg (`::after`); the list (`ul:has(> .z-20)`) paints the rope through the gap; the app's drag gradient
  (`bg-linear-to-b`, which turned the paper navy) is cleared. To pay for it, every ticket row now paints its twine as
  its background (`--sk-tw`, row 4 px taller with margin -4px) instead of `::before`, so the bubble no longer resets
  the twine. PIL vs b4ad19f (motion frozen): full differs only at 3 row junctions where the old twine showed a
  1 px wall gap (now continuous); lite also shows the card's 3 px drop shadow under a cv:auto row that used to clip
  it. Drag checked by emulating the app's drag classes (synthetic pointer events do not start the app's sensor);
  check.js 0 invalid. Full 49,934, lite 14,690. Not checked with a real mouse drag or in the desktop app.
- Minifier fix (2026-11-19, Fable review before push): since c60b438 `_cuts` offered a whole selector that starts
  with a pseudo-element as a nesting parent (`::-webkit-scrollbar-thumb{…&:vertical{…}}`), which matches nothing, so
  the vertical thumb lost its gradient tip; the expand-and-compare check missed it (it expands `&` as text). `_emit`
  now skips any parent containing `::`. Only that rule changed in out2/full.css (flat again); full 49,962.
- Tank clock 1/4 s (2026-11-19, Roger: "slower, every 1/4 s, same distance"; "make the kelp snap" read as faster):
  koi 3 px and bubbles 2/1/3 px per 1/4 s tick (koi cycle 106 s, bubbles 12 s), kelp pose every 0.75 s. Full 49,939
  (61 left: 60ce1f2's shelf rail took the room). Not re-measured; expected below the 1/6 s clock's +2.2 s.
- Bubble on the peg during a slide (2026-11-19, Roger: when a card above moves to Working, Skin Publishing slides and
  its bubble sits on the left by the peg). Cause: `Sidebar.motion.ts` animates `transform` on the li; with a transform
  the li is the bubble's containing block, anchor() fails and the bubble took its static place (peg). After the slide
  Chromium often kept that layout (off-screen repro: 1/4 bubbles back). Fix: attention rows get
  `transform: none !important` unless dnd-kit drags them, and `left` has the -300px fallback again. They now take their
  new place at once instead of sliding. Repro 5/5 back; mid-slide the bubble hides; 4 inks checked (Input default,
  Approval sets its own image); check.js 0 invalid. Full 49,988 (ink defaults reordered and the bubble's
  `box-sizing` dropped, Tailwind's preflight gives `::before` border-box, to pay for the rule).
- Fish tank alive again (2026-11-19, Roger: "find an ingenious way… you may change rhythms and speeds"). All tank
  motion steps on one 1/6 s clock (steps(), duration/steps = 1/6 s): the koi swim on one 624 px film strip
  (footer ::after, translate, 3 px steps, ~70 s cycle with both koi off stage between crossings), the bubbles keep
  three speeds on background-position in the list's ::before (its box clips them at the surface and the sand), the
  kelp tops sway 4 px on the list's ::after over still stems (new sprite `weed_s`). The list is `position: static` so
  its pseudo-elements sit on the footer; the footer clips horizontally (`overflow-x: clip`). Hover replay of the tank
  removed. Idle (`data/tank-idle-split`): +2.2 s CPU per 30 s vs the finite tank, against +6.9 s for the old infinite
  tank; 11 frames/s. Rejected with numbers: GPU bubbles with a counter-moving clip-path (+0.7 s more), kelp
  `steps(1)` on its custom property (still 60 fps), kelp on background-position (did not animate). Full 48,160.
  Checks: Electron scroll probe (flag on, hover back after the stop); :7508 check.js 0 invalid, no overlap, footer
  buttons hit-testable, 2 attention bubbles for the 2 waiting threads; light == dark except the known edge column;
  reduced motion stops all tank animations (the koi rests at the left). The dev demo worktree had been deleted:
  `/tmp/t3code-theme-demo` is now a local clone of /Users/roger/t3code at b0f0c44d22 (not a worktree), dev server
  `T3CODE_PORT_OFFSET=1775 vp run dev --home-dir /tmp/t3code-dev` (pid in /tmp/t3code-theme-dev.pid).
- Merge of the MacBook's bubble commit (2026-11-19). The MacBook thread built `ab3b631`/`ff9e756` ("every ticket
  that needs you gets its own bubble") from its own checkout (84ff6fa), without 389a4bb, c60b438 and 0fb2089, and
  installed that build on both Macs at 03:48, which removed the scroll flag (Roger: "scroll listens to hover again").
  Applied here with `git am -3` on top of 0fb2089: extras.css merged cleanly; out2 rebuilt; HANDOFF merged by hand.
  Merged build: full 47,664, lite 14,392; validator ok; Electron probe: flag on (0 rows hovered while scrolling,
  hover back 100–200 ms after the stop); :7508 check.js 0 invalid, no overlap, 4 attention rows each with its own
  fixed bubble; light == dark except the known 2 px edge column. Before installing a build, check that the checkout contains the commits of the other threads (`git log origin/main..`
  on each machine); the MacBook clone is `/Users/roger/.t3/projects/dave-the-viber`.
- Bubbles lost after a move (2026-11-19). Roger: a bubble vanished and did not return after cards moved while
  off-screen. Cause: `top: max(112px, calc(anchor(top) + 6px))`. Chromium kept the bubble's layout from when its row
  was off-screen above (clamped to 112) and added later scrolling at paint time, so the bubble stayed off-screen.
  Reproduced in the preview (row scrolled away, DOM move + 150 ms translateY like `Sidebar.motion.ts`, scroll back:
  hit test false; Roger's desktop log: `T=112px` for a row at 468). Fix: linear `top: calc(anchor(top) + 6px)`;
  same repro twice: bubble back. Side effect: a row half under the sidebar header puts its bubble up to the noren
  band (y ~50) until the row is fully hidden. The same clamp explains the 2026-11-17 missing-bubble report.
  First installed by patching only that declaration into the installed files on both Macs (they held the Mac
  mini's unpushed build); then the MacBook clone was reset to the Mac mini's main (75e86a2, the bubble commit came in
  as 3afdaf9) with this fix on top, and the result pushed to origin. Live check: no clamp in the published sheet;
  repro passes.
- Bubbles for every attention ticket (2026-11-19, Roger: "tot allò que tingui bafarada, que la mostri"). Cause of the
  missing bubble: the 8 page-level hosts served only the first 3 Approval/Input and the first Request/Woke ticket
  (`nth-child(-n+3 of …)`); a further ticket kept its stamp and got no bubble (Roger's screenshot: a 3rd+ Input
  ticket from the Mac mini environment). Which ticket was 1st..3rd changed as threads were answered or opened.
  Now each attention row's own `::before` is the bubble (fixed, `position-anchor: auto`), the twine of that row is
  its background (row grows 4 px with `margin-bottom: -4px`). Full 49,663 -> 48,192. Checked by injection: PIL diff vs
  HEAD 0 px except the composer caret; 7 simulated attention tickets (4 Input, Approval, Request, Woke) all show their
  bubble, also the open one; scrolled-out tickets hide theirs; check.js 0 invalid, same contrast numbers as HEAD.
  Not checked: desktop app, Mac mini, collapsed sidebar, light mode (no colour change).
  Installed 2026-11-19 on this Mac (`t3_theme_set`) and the Mac mini (file only, sha1 605279f6…; its server
  watches `themes/` and republishes, and its default theme is already `dave-the-viber`; a Mac mini child thread
  gets `capability_denied` on `t3_theme_set`).
- Scroll flag (2026-11-19, Roger: "can we turn it off while scrolling" → "implement it and test"). Rows leave
  hit-testing while the ticket list scrolls and take hover again 150 ms after it stops (extras.css, last block;
  `perf/REPORT.md` → "Hover off while the list scrolls"). Scroll test vs 389a4bb: −6.6 s CPU [−7.1, −5.7] (−24%),
  GPU −48% (equal to no skin), hover phase unchanged. Removing the rotation spring instead: −0.7 s, n.s. (not applied).
  Size: the minifier now also nests under a whole selector (`A{x}A>b{y}` → `A{x;>b{y}}`, `_cuts` in build2.py):
  full 49,727 → 49,234 with the flag (the minifier change saves 1,048), lite 14,626 → 14,392. `fx/cmp.js` old vs
  new on :7508: only the flag's animation/transition and renamed anchors differ (750 elements, drift 0);
  check.js 128 rules, 0 invalid, no overlap; light vs dark only the known 2 px sidebar-edge column (max 6/255).
  Hover after the stop: `min-width: if(style(--sk-busy:1):1px)` on the groups forces one layout when the flag flips,
  so the row under a still pointer takes hover again 100–200 ms after the scroll (CPU n.s., `data/final2-busy`).
  Full 49,265 before the merge below.
  Rejected: `content-visibility: visible` on all attention tickets (−190 chars, cost hover hits and frames).
  MacBook backup of the pre-flag theme: `themes/dave-the-viber.json.bak-2026-11-19` (db9e5876…). Not checked with
  reduced motion.
- Rebase on origin (2026-11-18, Roger chose rebase). Local main (9 commits: / $ @ menu, drinks menu, stamp, specials,
  headline, Dave typing, icons) had diverged from origin/main (10 commits from the Mac mini: perf harness, finite
  animations, painted torn edge, no brass peg, keys without slide, no colour fade). Resolved for origin's behaviour
  with the local size cuts: `--sk-peg` is now `{{peg_h}} 0 0 / 26px 16px no-repeat` (the core peg adds `border-box`
  and the `peg_shade` layer); the brass-peg rule and the key slide stay removed; Dave's typing is finite like the
  screen (`sk-type 9s steps(1) 2`, 18 s; hover replays it). Full 49,663, lite in limit; validator ok; check.js
  0 invalid, l3Lost 0, no overlap; sidebar light == dark (0 px > 8/255). Old local main kept as branch
  `backup/main-before-rebase-2026-11-18` (008654e); delete it once origin has the rebased commits.
- Skin vs no skin, resource cost (2026-11-18, Roger: "same stress test 5 times with and without skin, all consumption
  history"). Own harness in `perf/` (see `perf/REPORT.md`; drives `/Users/roger/t3code/.css-perf`'s Electron 44.10.1
  read-only; profile `perf/profile` is paired with :7508 and git-ignored). 10 fresh runs ABBA, d292df3 full vs empty sheet:
  CPU 50.8 vs 30.3 s per test (+68%), energy impact 1.83x, idle visible 50% vs 21% of a core (60 vs 16 fps).
  The idle cost is all from the 5 infinite animations (float, sway, swim, rise, screen): without their @keyframes idle =
  no skin. Memory: status changes add +300-450 MB that levels off (no leak) but stays while the animations run;
  without them it is released in ~12 s. Raw samples: `perf/data/*/samples.jsonl`.
- Hover while scrolling (2026-11-18, Roger: "remove the list's hover animations during scroll?"). Chromium updates :hover
  every frame under a still pointer: 150-500 row transitions per scroll phase. CSS has no scrolling state. 15 runs ABC/CBA:
  80 ms hover-in delay = no gain (-3%); no row transitions = -10% CPU over the scroll test, GPU -20..-37%, slow wheel -22%.
  Frame p95 unchanged (18.6 ms). Split: no colour fade alone -5%, no rotation alone 0. Skin not changed.
- Finite animations (2026-11-18, Roger chose it): sign, tank and Dave's screen play 13-20 s on appearance, then rest;
  they play again on hover of the sign, the counter or the composer lane.
  Tank (2026-11-18, Roger): after the pointer leaves it replays its intro (14-20 s) and rests. Each tank animation is
  listed twice; hover keeps only the last copy (infinite); on leave Blink matches names from the end, so the first
  copy is new and restarts. A delayed `@property` transition on the counts failed: Blink resolves `animation-*` from
  the base style, so the transition never reached them. 15 runs ABC/CBA: CPU 58.1 -> 42.9 s (-26%),
  idle visible 54% -> 18% of a core (no skin 17%). Installed in `~/.t3/userdata/themes/dave-the-viber.json` on the
  Mac mini; `t3_theme_set` was denied (thread without full access), so it shows after a reload or a theme switch.
  `perf/REPORT.md`.
- Rows: no colour fade on hover (Roger's choice after the split test: -5% CPU, the 320 ms spring stays).
- Final build fe3acaa (local 7a0b011) measured (15 runs ABC/CBA): CPU 48.0 -> 33.9 s per stress test (-29%; no skin 26.0), energy
  48 -> 31, idle 45% -> 19% of a core (no skin 17%), memory at end 1429 -> 878 MB (= no skin, all runs release it).
- One look in both modes: the header monogram ("SR") was the app's amber-600 / dark:amber-400; now #fbbf24. The sidebar
  edge was the app's sidebar ink at 10% light / 8% dark; now 8%. Open: the 1 px under that edge still paints
  (24,35,54) in light and (20,32,51) in dark, max 6/255; every layer there is transparent and body is the same colour.
- Card council (2026-11-17, Roger: "simplify the cards in chars and performance"; Council Fable Low + Astra Medium,
  1 round, blind). Applied what Roger chose: (1) the 8 attention bubbles stand still (`sk-bob`, its 8 delays and its
  reduced-motion entry removed; REPORT-ideas B1: the bob on an anchored box cost 740 ms layout per 8 s); (2) no
  brass peg on the current ticket (the akane frame already marks it; red pinned peg kept); (3) Snooze/Settle/Discard
  appear at once after the 300 ms hover delay and go at once on leave (no slide, no `--sk-kx/--sk-kt`, no span
  clip-path). Kept by Roger: the 10% status tint, the stain blur, all 8 bubbles. Full 49,322 -> 48,181 (-1,141),
  lite 14,986 -> 14,572 (-414). Dev demo :7508: check.js 0 invalid, l3Lost 0, no overlap; frozen pixel diff vs
  6f0ac45 = only the current ticket's peg (+ the composer caret); hover: keys visible, translate none, below the status.
  Not checked: OS light (no colour change), desktop app. Council patches: /private/tmp/council-cards-12964 (Fable),
  /private/tmp/council-cards-M3AY0n (Astra). Fixed 2026-11-18 (pre-existing since the first
  version): the Woke ticket showed its WOKE stamp and its bubble at once; the stamp-hiding rule now lists the Woke
  anchor row too (full +89). Dev demo: stamp clipped, bubble shown, check.js 0 invalid.
  Active since 2026-11-18 on the Mac mini and the MacBook (d292df3, full.json SHA-256 a2cc87f5…eb20; MacBook backup
  `themes/dave-the-viber.json.bak-2026-11-18`).
- Row `drop-shadow` measured (2026-11-17, Mac mini harness `/Users/roger/t3code/.css-perf`, plans `shadow-3f0d021`
  and `listshadow-3f0d021`, 5 reps, 50/200/500 tickets, results in `data/*-3f0d021.md`). Without the row shadow:
  hover GPU -206 ms [102, 304] and -162 [129, 197] per run (two runs), wheel@500 CPU -447 [326, 790] and -215
  [29, 666]; idle, status, wheel@200 n.s.; dropped frames and p95 unchanged (energy, not jank). All card filters
  (shadow + red peg + stain blur): wheel@500 -477 [369, 932]. Tried: ONE drop-shadow on the list `ul` instead of one
  per row (+54 chars): tickets pixel-identical (settled header/stack gain a shadow), rail hit-test OK, but it is
  WORSE when scrolling: wheel@500 GPU +244 ms [144, 274], wheel@200 +106 [63, 145] (the big filtered surface
  re-renders every scroll frame). Rejected. Not tried: a tilted `linear-gradient` shadow on the row (loses the torn
  edge in the shadow and snaps on hover).
- Painted torn edge (2026-11-18, Roger: "find another way to simulate the torn paper"; applied and installed).
  The card has no mask: its `::after` (3 px, 1 px past the paper with `overflow: clip` + `overflow-clip-margin: 1px`)
  paints the tear gaps in #112339, the shaded wall measured on screen; the shadows are the card's `box-shadow`
  (`--sk-shade` #060e1a73, also on the current ticket), the twine's `box-shadow`, and a baked peg shadow sprite
  `peg_shade` (alpha WebP) clipped to the peg box's content box so it falls only on the wall. No row `filter`.
  Frozen pixel diff vs 8f8a7c5: peg and untilted tickets equal; tilted tickets differ only in edge antialiasing; the
  2 px of shadow under the teeth is straight (was toothed). check.js 0 invalid, l3Lost 0. Harness (`paint-3f0d021`):
  hover GPU -249 ms [158, 393], wheel@500 main -314 [37, 1042], status CPU +132 [6, 276] (the extra ::after per
  ticket, ~0.2 ms per change). Full 48,181 -> 48,477, lite 14,572 -> 14,868.
- Project icons back on the left (2026-11-18, Roger: "the project icon sits on the right if it is not an image").
  The dish-line badge (`order: 1` + ring) matched every `span:first-child:has(svg)` in a combobox row, so lucide
  project icons (folder, wrench, "No project") moved after the name in the sidebar filter and the composer project
  picker; favicons (`img`) and emoji icons stayed left. The badge now matches only `> .isolate`, the app's wrapper of
  a model's provider mark. Without the ring the app's "No project" mark (`dark:text-gray-400`) was 2.0:1 on the
  paper and differed by OS mode; it now inherits the row ink (#2a1d16) in both. Full 49,931 -> 49,928. Proof (A/B/A
  computed style, HEAD vs new, drift 0): model picker 0 diffs (Favorites, Codex, Claude); project popups differ only
  on svg-icon spans (order, ring, svg width) and the no-project colour. check.js 0 invalid. Committed together with
  the Dave typing rhythm below (Roger: one commit); the combined build equals the live rhythm build plus these two
  rules only. Full 49,996: **4 chars left**; the next full-edition change needs a size pass first.
- Dave typing rhythm (2026-11-18, Roger: both fingers alternated with no rest). A 0.8 s cycle: left finger 0.24 s,
  rest 0.16 s, right finger 0.24 s, rest 0.16 s; to rest, `--sk-x: -9em` moves the patch out of its box. The patch is
  now a 9x2 conic-gradient in the shirt colour with one quarter in the outline colour (`--sk-a` 270deg left, 180deg
  right), x 76 px / 52 px. Built and verified by the "Scheduled Writing Budget Decision" thread outside the repo
  (rest phase pixel-identical to Dave idle) and published there at 15:53 (49,999).
- Dave types (2026-11-18, Roger: "fer escriure al Dave de tant en tant"; then "arms stay where they are, each hand
  disappears completely behind the screen, no 1 px profile left"). For 3.6 s of every 9 s one finger at a time sinks
  behind the lid, switching hands every 0.4 s with the screen flicker. A shirt-coloured 7x2 gradient patch (sprite x
  17-23 left, 31-37 right, rows 38-39) covers the finger and its side outline. The keyframes set only custom
  properties (`--sk-g` glow, `--sk-x` hand, `--sk-tap` patch width), which saved 76 chars against repeating the
  `background-size` list. Rejected: arms lowered with hands hidden (Roger: no; also 50,024-50,101 chars, over the
  limit). Full 49,712 -> 49,931 (69 left); lite unchanged. check.js 0 invalid; light == dark on the Dave crop;
  hidden with Dave at 1120 px; reduced motion stops both animations (patch width 0). Published locally on the
  MacBook (installed JSON = build; live page without injection runs both animations). Previous live file:
  `final2/published-before-2026-11-18-typing.json`.
- No-project headline (2026-11-18, Roger: "No està estilitzat"). Without a project ("What should we work on?" /
  "No project", also "Add a project to start") the app renders a bare `h1` with no `.group/draft-hero`, so the
  chalk rule missed it. The rule now matches `[data-chat-composer-stack] h1` and the `p` after the h1 or the hero;
  gold goes to `h1 button` and `[data-draft-project-trigger]` (the project picker in both states). With a project
  the matched elements are the same set as before (checked live). Full 49,739 -> 49,807. check.js 0 invalid;
  pixcheck headline 14.56:1, "No project" 9.69:1; light == dark on the headline box. Published and verified after
  a reload without injection. Previous live file: `final2/published-before-2026-11-18-headline.json`.
- Specials model picker (2026-11-18, Roger chose mockup C "Specials neon" of three, then "the chef's stamp should be
  a round chef seal with a thumbs-up", "CHEF in letters, not the hat", "a bit smaller", "more like a pixel badge: a
  thumbs-up with CHEF under it", "a closed fist is fine, smaller, not rotated", "badge at 50%", "the check on the left, floating, for levels and models", "remove the pink neon" frame that marked the
  cursor in the model list but the choice in the HEAT column). The model picker popover is the kitchen's night-navy specials board, the drinks
  menu's sister: a 90 px header with `src2/sprites/specials.png` (75x32, `SPECIALS_P`: Brush Script "Specials", cyan
  ring, "(chef's choice)" in the 3x9 hand font), a TONIGHT neon label, pink neon kbd prices, a darker
  provider rail with cyan rings, a pink ALLERGENS ribbon, a "HEAT" effort column with glowing amber pips, and a footer
  line "Prices in tokens. May contain traces of slop. Ask Theo about the full allergen list." The shared dish-line
  rules read `--sk-lead`, `--sk-price`, `--sk-ring` (defaults keep the cream combobox look elsewhere: branch, font
  pickers). The koi short-list rule is gone. The default effort level carries `src2/sprites/chef.png` (19x15 mask drawn at
  final size: a closed-fist thumbs-up over "CHEF" in the 3x5 font, cut out of a chamfered cyan plate) at 1x (19x15
  px, 2x2 device px per pixel), unrotated, centred on the 32 px row and anchored 40 px from its right
  edge (a checked "Extra High" default with its check ends at 109 of 175 px; the badge spans 116-135), with a cyan glow; it replaces the "CHEF RECOMMENDS" text (the
  backslash pitfall no longer applies here). Two Luna Low imagegen passes could not reduce a thumbs-up to the grid; the
  grid is hand-drawn. The selected model and level carry their check in a 24 px left gutter
  (`.lucide-check` absolute at 6 px), so names and levels share one column. The cursor is the gold frame of every menu (the global pink brush is
  cancelled inside the picker, no 6 px text jump); the choice is the check only. Full 49,815 -> 49,739 (lite 14,529 unchanged). check.js 0 invalid; scan.js no contrast failure in
  the popup; light vs dark picker crop identical except the search caret blink. Verified in the published theme after
  a reload without injection. Previous live file: `final2/published-before-2026-11-18-specials.json`.
- Size pass for the Specials model picker (2026-11-18, Council: Fable Low + Sol High). Full 49,793 -> 48,735
  (-1,058), lite 15,009 -> 14,529; with the uncommitted Specials picker on top full is 49,815 (50,186 UTF-8
  bytes; a gallery that counts bytes would refuse it). Measured in order (full/lite):
  - `)` space dropped in declaration values; kept before `+`/`-`, in strings (with escaped quotes), after `\`
    (-85/-31).
  - 8 shorter attribute matches `$=row-card`, `$=w-slim`, `^=sidebar-draft-i`, `$=ned-divider`, `$=t-strip`,
    `$=b-text`, `$=a-viewport`, `$=m-content` (-397/-225). The live DOM and the app's JS bundle hold no other
    value with these ends; `ned-` because a future `settled-divider` would match `d-divider`.
  - 3 single-use hex vars inlined, unused `--sk-line` dropped (-64/-17); `:not(:first-child)` ->
    `:nth-child(n+2)` (-33/-33); `transparent` -> `#0000` before `!` (-12).
  - `--sk-*` short names: 62-letter alphabet (-121/-17), then Latin-1 letters without the `k` (`--À`…`--ÿ`;
    62 one-letter names, the rest two letters) (-346/-157). The validator and the app count UTF-16 units, not
    bytes (full is 49,101 UTF-8 bytes). The app's own sanitizer (`ko`, copied from the bundle) drops no
    declaration of the new build.
  - Rejected by the Council (future-app collision): `[class*=p\/sidebar-s]` for `.group\/sidebar-status-slot`
    (-216; a new `group/sidebar-s…` class would move bubbles), `$=r-host`, `$=r-footer` (`editor-footer` would
    get z-index 1000), `$=r-inner`/`$=r-inset` (`drawer-*`), `^=conv`, `$=w-card`. Also rejected: dropping the
    flags on `.chat-markdown a`, `.chat-markdown :not(pre)>code` and settings-group. `fx/prune2.js` said ok, but
    unlayered app rules with higher specificity win without them (`.chat-markdown a:not(.chat-markdown-file-link,
    …)`, `.user-message-markdown :not(pre)>code`, `[data-provider-detail] [data-slot=settings-group]`); the
    tested page held only file links. Sprites are already minimal (cwebp -z 9 saves 0 bytes).
  - Proof vs HEAD: CSSOM `cssText` of every rule equal (326 full, 90 lite) except 7 full / 2 lite rules whose
    values are equal after substitution (inlined hex, `#0000`);
    computed style 0 diffs (custom properties and renamed anchor names excluded) in conversation (dark, light),
    model picker, command palette, Settings, question banner; frozen pixel diff 0 in conversation and Settings,
    banner 397 px all in the app's "Working for 2m 18s" timer. check.js 0 invalid, l3Lost 0, no overlap.
  - Not checked live: Mac mini status demo, slim rows, draft indicator, context strip, Stop, terminal drawer
    (CSSOM only), and the published theme (not published in this pass).
- Chef stamp (2026-11-18): the published theme never showed "CHEF RECOMMENDS" (only a pink sliver under Low).
  The served CSS loses `content:"CHEF\A RECOMMENDS"` although the theme file holds it and the injected build works.
  Now `content:"CHEF RECOMMENDS"` + `display:block; width:min-content` (two lines, no escape); verified in the
  published theme after a reload. Full 49,779 -> 49,793. Previous live file: `final2/published-before-2026-11-18-stamp.json`.
- Drinks menu (2026-11-18, Roger: the project picker "should be a drinks menu", icons much bigger, shortcuts as
  prices, WebP lettering "Drinks (pick your poison)", then "hero header" and "stack vertically"). Scope: the command
  palette submenu with a Back button and two-line rows (`:has([aria-label=Back]):has([role=option] .flex-col)`), i.e.
  "New thread in…"; Change theme / appearance and the root palette are unchanged (checked live). The popup `::before`
  is a 120 px navy hero with `src2/sprites/drinks.png` (61x29, `DRINKS_P`: neon core, pink ring, gold subtitle; the
  script is macOS Brush Script 26 px rendered without antialiasing plus a 1 px ring, the subtitle a hand-drawn 3x9
  font) at 3x; max-height 34rem so the list keeps its rows; the "Projects" label is hidden. Icons 32 px, a dotted
  leader from the title to the shortcut, the shortcut a granat pixel-type price aligned with line 1. The legend-list
  re-measures the rows (no overlap). Full 48,741 -> 49,779 (WebP 436 chars). check.js 0 invalid, l3Lost 0;
  dark == light on the card (only the caret differs, max 7/255). PUBLISHED locally; previous live file:
  `final2/published-before-2026-11-18-drinks.json`. Pitfall: the minifier drops the space in `#color {{token}}`;
  put the token first.
- Size cut for the drinks menu (2026-11-18, Roger: HANDOFF options 1 and 2 + Council). Full 49,881 -> 48,741
  (-1,140 = flags -526 + shared values -614), lite 14,986 -> 15,009; with the drinks menu block full is 49,779.
  Option 2 was already done (atlas, 6db2d13), so the second cut is shared values as custom properties: `--sk-peg`
  holds the whole peg layer, `--sk-tear` the two-layer slip mask, new `--sk-cut` (1 px notched polygon), `--sk-foot`
  ({{base}}), `--sk-bb` (footer bubbles layer). `--sk-notch`/`--sk-base` were taken: check a new name with
  `rg -- --sk-<name> src2` first (a collision broke every `--contrast-*` token in a first draft; cmp.js caught it).
  `!important` prune: 52 flags removed (popups, tooltip, switch/select, Usage, search results, user bubble, code
  radius, changed-files card, footer buttons, all 9 content-visibility flags: the app sets it only through
  `@layer utilities .[content-visibility:auto]`, no inline style). `fx/prune.js` drifted in this run: the sidebar
  re-renders while other threads run (baseDrift 47), so every group read "needed". Use `fx/prune2.js` (paired
  per-flag test, synchronous, only elements the rule matches) and `fx/cmp.js` (HEAD vs new, whole page).
  Proof, cmp.js, computed style of every element + ::before/::after (custom properties excluded), drift 0: equal in
  the observed states: thread view (dark and OS light), changed-files card, composer focus, model picker, project
  combobox, context menu, select popup, settings dialog (General, Providers), command palette, /usage, thread search,
  tooltip, footer hover, row hover + key-button hover, keyboard focus, settled shelf open; lite 0 differences. The
  only difference: one anchor name renamed by the minifier (--ke2 -> --kg2 on both anchor-name and position-anchor).
  No real `menu-popup` could be opened; its only competitors (`.dropdown-glass`, the `:focus` ring) are in
  `@layer utilities`/`base`, so they lose to a normal theme declaration. Frozen screenshots 0 px (thread view with
  DISH stamps, model picker card). check.js 0 invalid, l3Lost 0, no overlap; the validator passes on both editions.
  Council (Fable Low, Sol High), round 1: both "go with changes", asked for menu/select/command-palette states before
  removing the popup flags; round 2: both "commit with changes". Sol still preferred restoring 82-85, 89-90 and the 7
  unseen content-visibility flags (full 48,871); kept removed on the layer evidence above.
  Not checked: question UI banner (no removed flag or new variable touches it), attention bubbles other than Input
  (computed style of the hosts equal), Mac mini demo, desktop app. If a colour, radius, shadow or a bubble "goes
  away" in one state, put `!important` back on that declaration.
- Settled stack under the water + spike foot (2026-11-17, Roger): the settled slips (z 1000 - sibling-index(), up to
  999) painted over the fish tank, because the footer had z 22 in the same stacking context (sidebar-container); this
  predates today's changes (seen in e04711c). Footer z 22 -> 1000. Closed settled header: the rod stands on its foot
  again ({{base}} at the box bottom, x 0..36 with the rod at 12); open: no foot, the rod runs down (rod x 23 = slips 23).
  Full 49,176 -> 49,322, lite 14,843 -> 14,986. Previous live file: `final2/published-before-2026-11-17-tankz.json`.
- Spike tip (2026-11-17, Roger: the settled header should be only the spike's point, smaller): the header ::before
  is a 2 px tip on the rod drawn with two gradients in the rod colours (no sprite), level with the label; open, the
  rod runs down to the slips (x 23 = slips' rod x 23, measured). The box keeps 32 px, so the header does not move.
  SETTLED text now starts where WORKING does. `spike`/`spike_open` sprites and SPIKE_P removed. Full 49,381 -> 49,176,
  lite 14,904 -> 14,843. check.js 0 invalid. Previous live file: `final2/published-before-2026-11-17-spiketip.json`.
- Saucepan + static stamps (2026-11-17, Roger: remove the dish and pot animations; Working = a saucepan, "cassó").
  `sk-steam` and `sk-dish` are gone (keyframes, animation rules, their reduced-motion entries). Working and the working
  shelf show `src2/sprites/saucepan.png` (12x12, H1: two steam wisps, flat rim, 1 px handle rising in three steps),
  hand-drawn from Luna Low imagegen references after Roger rejected a traditional pot, blue flames, knife/maki/toque.
  `pot_b` left the mask atlas: icons after it moved 16 rows up (12 px scale) / 24 px (bubbles, 1.5x); proof: new
  atlas == old atlas minus rows 44-59 with the saucepan in rows 28-39. Full 49,998 -> 49,381; lite 14,926 -> 14,904.
  Live inject: check.js 0 invalid, l3Lost 0, no overlap; Input bubble icon and the saucepan stamp checked on screen.
  Not checked live: keys on hover, Failed/Limited/Draft/Request/Woke stamps (covered by the atlas proof), desktop app.
- Idea 3 (2026-11-17, published): content-visibility visible only on anchored attention rows; perf reports on the
  Mac mini in `/Users/roger/t3code/.css-perf/` (REPORT.md, REPORT-032c3f5.md, REPORT-ideas.md).
- "MAIN COURSE" leaked (2026-11-17, Roger): since 6db2d13 the label rule was a top-level `[role="listbox"]::before`,
  so every listbox (command palette, selects) showed it. It is now nested in the picker popup rule. Live: command
  palette listbox `::before` content none, picker "MAIN COURSE". Full 49,997 (3 free). PUBLISHED locally.
- Allergen ribbon (2026-11-17, Roger: "Millora-ho" on the provider rail). The ALLERGENS label floated at the rail's
  foot, far from the badges, with the shared brush padding (right 16px) pushing it off-centre. It is now the
  `::after` of the rail's flex column (`.min-h-full`), so it follows the last badge in flow: `flex: 1` makes it a
  ribbon down to the foot, `margin: 0 auto` centres it, own padding (`!important` against the shared rule), label at
  the top (`text-align: end` in `sideways-lr`), swallowtail end. Full 49,995 (5 free). check.js 0 invalid,
  l3Lost 0; white on pink 5.0:1. PUBLISHED locally.
- Picker council fixes (2026-11-17, Roger: "/impeccable council" on a screenshot, then "7 punts + koi gran"). Council
  Fable Low + Sol High (plan-pace routes), blind to each other. Fixed: (1) the "Default" label is a visible
  `span + span` when another level is chosen and `.sr-only` only when it is chosen, so the stamp now targets
  `> span + span` with `position: absolute` (10px, -12deg); (2) Silom's V read "UIBER": the sign uses `Phosphate,
  var(--sk-pixel)`; (3) the chosen level's check is `order: 1` (after the label), so all pips end at one x;
  (4) the hidden favourite toggle (24px) sat between leader and price: it is now `order: 1` in the actions box, after
  the price; (5) the build collapses double spaces inside strings and `\25C6 ` eats one space, so the sign was
  lopsided: literal "◆" (also in "◆ SIDES"); (6) the app's selected-tab bar `[data-model-picker-selected-indicator]`
  is hidden (the gold disc marks the tab); (7) footer toggle groups are printed boxes, the active one inked in;
  plus the house koi 72×42 in the list's empty corner while the list has fewer than 5 options.
  Rejected from the council: badge before the name (menus list allergens after the dish), shrinking the popup
  (app-owned height), dropping the check. Known: when Medium (default) is chosen, the stamp covers its check; the
  brush still marks the choice. Full 49,625 → 49,985 (15 free), lite unchanged. Live inject: check.js 0 invalid,
  scan.js nothing under 4.5 in the picker, picker light == dark 0 px. The list is virtualised (each option in its own
  wrapper), so the koi guard counts wrappers: koi with 2 and 4 options, none with 5. Not checked: DPR 1, desktop app. PUBLISHED locally; previous live file `final2/published-before-2026-11-17-council.json`.
- Menu-card model picker + mask atlas (2026-11-17, Roger: "B, but even more exaggerated … make it pop"; size via a
  council of Fable Low + Astra Medium at Roger's request). The picker is the house's printed menu: paper with a
  perforated top, the restaurant's own sign "◆ VIBER AGENTS ◆" with the house koi (not the game's sign), "MAIN COURSE"
  dish lines (name, provider mark as a round allergen badge, dotted leader, shortcut as the price in #a01e55), the
  provider column as the "ALLERGENS" key, "◆ SIDES" for reasoning (leaders, 1-6 pips via sibling-index(), chosen on
  the brush), the app's hidden "Default" shown as a rubber stamp "CHEF RECOMMENDS", and Roger's foot note "Prices in
  tokens. May contain traces of slop. Ask Theo about the full allergen list." No text under 4.5 in the picker.
  Mask atlas (`atlas` in src2/sprites2.py): 12 icons (waiting, working, pot_a, pot_b, settle, discard, failed,
  limited, draft, input, request, woke), 12 px wide, 4 empty rows between; masks use `var(--sk-m, var(--sk-atlas)) 0
  calc(box/2 - var(--sk-y))`; bubbles clip each background layer to an 18 px content box (Fable's method; my first
  claim that bubbles could not use an atlas was wrong). Approval stays its own image (half-device-pixel tie at 1.5x).
  Full 48,762 → 49,625, lite 15,609 → 14,931. Proof vs HEAD: bubbles and main view 0 px; sidebar 36 device px differ
  on the edges of three tilted stamps (a 1 px grey halo on the steam is gone): ACCEPTED by Roger as a known deviation
  from the pixel-diff-0 rule. check.js 0 invalid, l3Lost 0. Not checked: light vs dark for the new picker, DPR 1,
  approval/request/woke bubbles live (only Input was on screen), desktop app.
  `!important` pruning in picker and Settings states found ~14 flags safe beyond the static guard (~140 chars), not
  applied (method: flat build, flag k in out2 = k-th source flag except the two dropped -webkit-backdrop-filter).
- Picker fixes (2026-11-17, Roger's screenshot): "Show more" is a text span where a model row has its mark, so it
  got the 24 px dark plate and wrapped. The plate now needs a mark (`span:first-child:has(svg)`). The chosen
  reasoning level's label has `margin-right: auto`, so its check and pips stay at the right edge like the other
  rows. Full 48,762 (1,238 free), lite unchanged. Live inject: plate gone, label 72 px on one line, 5.9:1+ ink on
  the row; pips of all 6 levels end at the same x. Both validators pass. PUBLISHED locally 2026-11-17 with the
  `!important` pruning below (Roger approved); previous live file: `final2/published-before-2026-11-17-prune.json`.
- `!important` pruning (2026-11-17, Fable, at Roger's request "fix everything"): 74 of 197 flags removed from
  `src2/core.css` (26) and `src2/extras.css` (48). Full 49,513 → 48,749 (1,251 free), lite 15,859 → 15,609.
  Why it is safe: the app puts Tailwind in `@layer`s and the theme is an unlayered adopted stylesheet, so a normal
  theme declaration already beats every layered utility. A flag is still needed against inline styles, the app's
  ~230 unlayered rules, app animations, and other theme rules.
  Method: `fx/prune.js` on a flat build (`NEST` False) removes flags in groups in the live page and keeps every flag
  whose removal changes any computed standard property of any element or ::before/::after (104 of 110 testable
  flags passed; 87 flags sit in rules that match nothing on the test page and were kept untested). Then a static
  guard kept 30 more: every flag on opacity, transform, translate, scale, rotate, width/height, inset, position,
  display, visibility, pointer-events, transition, animation, overflow (JS and `animate-*` set those). For the
  rest, each competing theme or unlayered app rule on the same property family that can hit the same element
  (state pseudo-classes and state attributes stripped) must lose by specificity and order alone: 0 conflicts.
  Proof, HEAD build vs pruned build: computed style equal on 3,720 elements + pseudo-elements in dark, in light,
  for lite, and with the model picker open (3,842 elements); frozen screenshot pixel diff 0 outside the caret
  (66 px blink, same as two shots of one build); check.js 0 invalid, l3Lost 0, no overlap; both validators pass.
  Not checked: hover/focus states by screenshot, dialogs, Settings, question UI, Mac mini status demo, desktop app.
  Known limit: a flag removed from a rule that later also matches an element with an inline style or a JS
  animation on that property will lose to it; if a colour, radius, padding or shadow "comes back" in one state, put
  `!important` back on that declaration. Screenshot pitfall found: the first shot after switching
  edition (lite ↔ full) misses the pad and popup text; inject the same edition twice before comparing.
- Model picker as the house menu + build size passes (2026-11-17, Roger chose proposals 1, 2, 3, 5; size ideas from a
  Fable Low consult at Roger's request). Build (tools/build2.py): data URIs are `url(data:;base64,…)` unquoted,
  MIME-less and unpadded; `^= $= *= ~= |=` values unquoted; @keyframes renamed to one letter (whole-name match);
  single rules with a shared-prefix selector list nest; `::before/::after` → `:before/:after`. Dead
  `[data-thread-details-card]{border-radius;box-shadow}` removed. Full 49,414 → 48,393, lite 16,234 → 15,859, with
  no source change in the look: computed style of all 3,721 elements + ::before/::after equal (custom properties
  excluded, URIs and keyframe names normalised), frozen screenshot pixel diff 0, out2/sprites/*.webp byte-equal.
  Picker (extras.css, after the kbd rule): key caps for shortcuts; model rows framed with the mark on a dark plate,
  the row under the cursor named on the pink brush (`--sk-brush`, now shared with section labels); the Reasoning
  header a navy band "◆ REASONING" in Silom gold; level pips 1-6 via `sibling-index()`; the chosen level on the brush.
  Full 49,513 (487 free). check.js 0 invalid, l3Lost 0; no text under 4.5 inside the picker; picker body light ==
  dark (differences only at its bottom edge over the pad, cause not isolated). Unknown: whether gallery importers
  accept MIME-less data URIs. Reserve idea from Fable: a mask atlas (~−550 est.).
- Sprite derivations (2026-11-17, Roger chose A+B+C): Dish's 2nd frame and the pot's 4th frame are the mirrored
  sprite (`scale: -1 1` in `sk-dish` / `sk-steam`); `working2.png` and `pot_c.png` removed. The bubble inks are
  the status masks under a `lighten`-blended ink rectangle (18x18 px, inside the white body); the four `*_ink`
  tokens are removed. Full 49,881 → 49,414 (−467); lite 16,183 → 16,234 (+51, three masks became vars). Isolated
  test with real sprites at DPR 2: mirror frames 0 px at 4 phases; inks ±1/255 (Chromium dithers gradients;
  exception recorded in AGENTS.md). Live inject: 125/125 rules, 0 invalid, l3Lost 0, Input bubble ink correct.
  Not checked: light vs dark, DPR 1, Working/Dish rows live (none open). Not published.
  Rejected after measuring: fish mirror (CSS cannot flip one background layer; `fish_l` is already derived in the
  build), kelp trunk/top split (`weed_b` = `weed_a` with the top 7 rows 2 px left, but 3 more layers cost more
  than the ~48 chars saved), spike = open spike + foot (−55 full, +108 lite). Each WebP data URI has ~100 chars of
  fixed cost, so splitting sprites into parts loses; removing whole tokens wins.
- Dave seated (2026-11-17): Roger edited the original PNG in Affinity. His exported 56x60 PNG is used unchanged;
  the palette includes the colours and partial-alpha pixel in his export. The laptop is drawn 12px lower at 2x so
  its base touches the counter; this keeps its screen position while placing Dave lower behind it. Full 49,708;
  lite 16,183. Activated locally on the MacBook; installed JSON equals the build, SHA-256 f9340f118761bd2bc6f1bfad624b98b56607fb6cf53abb9b3b13f23d5a4fc987.
  Both validators pass; source PNG and WebP match at every visible pixel. The edited sprite has not been checked
  visually in the app. Aquarium bubbles fix and desktop titlebar are included.
- Earlier Dave fan-art (2026-11-17; superseded by the seated edit above): newly drawn from the official Digital
  Extra character sheet's SUSHI BAR poses, found by Luna Low. Straw hat, pale blue shirt, broad build and goatee;
  programming behind a silver laptop with a cyan fish. Roger kept the original broad goatee, with its uneven side
  corrected, and asked for black hair. `src2/sprites/dave.png` is now 56x60, 17 opaque colours,
  binary alpha; `DAVE_P` matches it. The old 28x30 reduction lost the eyes and fish. CSS and the displayed 56x60
  size stay unchanged. Integrated with `textures-backgrounds` at 3ae1ad5 on main: the desktop titlebar and collapsed
  bubble size cut are included. Committed full 49,636; working full 49,684 with the pending aquarium selector fix;
  lite unchanged at 16,183. Built-in imagegen prompt and conversion
  notes: `demo/menus/dave-fanart-prompt.md`. Build and both validators pass; lossless WebP matches the PNG.
  NOT activated: the installed theme still has the prior sprite. No new browser or desktop check for this sprite.
  The bar capture below shows the prior artwork. Sprite preview: `demo/menus/dave-fanart.png`.
  The pending aquarium selector fix and its rebuilt `out2/` remain unstaged for their owner. Main contains the
  generated Dave image and desktop titlebar rules. No active theme change during this integration.
- Restaurant bar (2026-11-17, Roger: the bottom bar is the restaurant counter, same height as the sidebar's, the pad
  stays down in a new thread too, stools, Dave at the right behind a laptop with a lit fish). extras.css "The
  restaurant bar": `.chat-composer-lane` gets `position: relative; padding-bottom: 40px`; its `::after` is the counter
  (plank + front, 60 px, the sidebar footer's recipe, so plank y 740..756 = the sidebar's); its `::before` is
  everything behind the bar (Roger: stools never in front, always behind): stool backs (`stool`, 16x14 spindle backs,
  2x, every 80 px, 4 px hidden under the plank) and Dave (`dave`, 28x30, 2x, right 38 px; an ORIGINAL character, not
  the game's: white headband with a pink stripe, indigo happi, laptop lid with a lit fish) with a screen-glow
  flicker (`sk-screen`, off under reduced motion). The composer area's own `::before/::after` are bubble hosts, so the
  bar must not use them. New thread: `[data-chat-composer-overlay]` `justify-content: flex-end` (2026-11-27: the app now centres with a
  `::before` spacer in a flex column, and its h1 is a column, so the quay picture uses `width: 660px`, not `flex-basis`); the
  context strip (checkout / branch / access) rests on the plank with a night background over the stool backs.
  Pad bottom on the plank: thread 741, new thread strip bottom 740. Last message stays above the pad. Light == dark
  0 px on the bar band; check.js 0 invalid, l3Lost 0. Full 48,629 (flat 55,482); lite unchanged. Capture
  `demo/menus/bar.png`. Stools tile from the right edge (one hidden behind Dave), so narrowing slides them behind
  the pad. The app pushes the pad left by `--chat-lane-inset-end` (276 px at 1280, 0 at 1240); Dave and his glow get
  width 0 when the gap right of the pad is under 120 px (`--sk-d` clamp; checked 1280/1240 shown, 1228/1120 hidden).
  Full 49,913: 87 chars left. Not checked: right panel open, desktop app.
- House menu card (2026-11-17, Roger: "personalitza la interfície i els menús amb els colors, formes i tipografia
  d'aquestes captures", 4 screenshots of a pixel sushi-bar game UI; mood, palette and shapes only, no copied art).
  NOT published yet. extras.css "Controls: the house menu card":
  menus, popovers, comboboxes, selects and the command palette are cream cards (#ece2d4) with a 2 px copper border
  (#a86030), dark outline and pixel shadow; the card re-inks the app tokens (`--contrast-*`, success/warning/error/diff)
  so all children follow. Highlighted row = 2 px gold inset (#e4b460); checks pink. Section labels (`*-label`) are
  pink brush strokes (#c8346e, white); dialog titles a gold ribbon. Dialogs and the thread details card: navy #283246
  board, copper frame + gold hairline. Primary buttons hot pink #e4106c (white 5.7:1); switches square, pink when on,
  gold ring; select triggers recessed; settings group cards #303c54; tooltips navy tag with a gold edge.
  Type: `--sk-pixel` = Silom (macOS), Krungthep, then `--sk-round` (no font embedding: `src()` is banned).
  All popups and toggles have square corners. Full 40,323 → 43,607 (flat 49,687: a flat build plus the textures
  thread will exceed 50,000); lite unchanged. Checked: check.js 0 invalid / l3Lost 0 / no overlap; scan.js no new text
  under 4.5 (details card disabled buttons were 3.96 before and are unchanged); light == dark inside popups and
  settings except pre-existing gaps (left settings nav/fish tank, identical in the HEAD build). Captures `demo/menus/`.
  Not checked: alert dialogs with a real title + primary button (none reachable without a destructive action),
  desktop app, Windows/Linux fonts.
  Merged with the textures branch (2026-11-17): the Settings dialog keeps the seigaiha wallpaper (the navy board fill
  excludes `[aria-label=Settings]`); group cards sit on it. Combined check: check.js 0 invalid / l3Lost 0; Settings
  light == dark except the pre-existing left-nav/fish-tank gaps. PUBLISHED locally 2026-11-17 (previous live file
  `final2/published-before-2026-11-17-menus.json`).
  Settings tank fix: the fish tank pseudo-elements are scoped to `sidebar-inner`, so Settings' side nav (its own empty
  `sidebar-footer`) keeps only the wood counter; its last items are no longer covered. Full 44,763.
  Breadcrumb (Roger: "posa el breadcrumb també en silom"): `[data-chat-header] [data-slot=workspace-breadcrumb-text]`
  uses `--sk-pixel`; the header's buttons keep `--sk-round`. Full 44,823 (flat 50,973). check.js 0 invalid, l3Lost 0.
  Usage (Roger: "també caldria estilitzar el usage"; `/usage` is `dialog-popup[aria-label=Usage]`): seigaiha wallpaper
  like Settings, limit cards #303c54, Silom numbers and header crumbs, each meter (`button[aria-label*=left]`) a
  recessed track whose fill (the part left, provider colour inline) shows as 6 px lit segments with 2 px gaps (`mask`; Roger preferred these to 10 px), the pace
  mark a 4 px pink pin, reset chips navy tags with a gold edge, the pressed view toggle pink. Light == dark 0 px in
  the dialog; check.js 0 invalid. Cost/Tokens views not seen: this connection has no diagnostics access. Full 45,469
  (flat 51,803). Capture `demo/menus/usage.png`.
  Changed-files card (Roger: "needs to be stylized and opaque"; `[data-changed-files-state]`, sticky
  `[data-changed-files-header]`): opaque navy board #283246, 3 px copper border, dark outline, 6 px drop shadow
  (fits the 4 px gap inside the lane's `overflow-x: clip`); header #1c2436 with a gold top hairline and copper
  bottom rule, title in Silom gold; square rows, hover #303c54 + 1 px gold edge. File-type icons get a per-mode
  inline colour from the app (light-mode CSS icon 1.9:1, image 2.6:1 on navy), so all are gold `!important`.
  Text ≥ 5.39:1, icons ≥ 3.9:1; light == dark on the card (only diff: the swinging sign); sticky header hides rows;
  check.js 0 invalid, l3Lost 0. Full 45,975. PUBLISHED locally 2026-11-17 (previous live file
  `final2/published-before-2026-11-17-changedfiles.json`). Not checked: hover contrast of folder names on #303c54 by pixel.
- Textures and backgrounds (2026-11-17, branch `textures-backgrounds`, NOT published; Roger: "patterns/textures i imatges
  de fons per a la resta de la interfície … i també el fons de la barra lateral"): sprites `wall` (32x32, four glazed
  tiles with grout, bevel, glints, a chipped corner; replaces `tile`, shown at 64 px), `seigaiha` (24x12 wave scales in
  3-5% white, 48x24 px) and `beam` (32x26 dark wood, 64x52 px). Wall in core.css (both editions; Settings' side nav
  shares it in full, under a 30% inset shade). extras.css "Textures and backgrounds": seigaiha wallpaper (fixed to the
  window, so it lines up across panes) on the conversation, the right panel, the Settings dialog, the empty/loading
  timeline (`[data-timeline-loading]` made transparent) and the changed-files sticky header; the chat header and the
  right panel's tab bar are one wood beam. Full 40,286 → 41,326 (+1,040); lite 15,253 → 15,337 (+84).
  Pixel contrast (tools/pixcheck.py, median ring / brightest ring pixel): header 4.86 / ≥4.7 (the "/" separator; the
  beam's light streak was darkened to `#4f321f` for it), conversation 5.97 / 5.34, panel 6.57 / 5.74, wall labels
  9.57 / 5.87, Settings nav 6.68 / 5.53 (4.33 before the shade), empty state 7.33. Light == dark: 0 px on every textured
  surface. check.js full + lite: 0 invalid, l3Lost 0, no overlap. Captures `demo/textures/`.
  Night window (2026-11-17, Roger: night landscape at the top of the sidebar, behind the logo): sprite `night`
  (128x26, 14 colours, shown 256x52, repeat-x): navy sky with dithered bands, stars, moon and its broken reflection,
  moonlit ridges, sea, shore lights, a cherry branch top right, and a wood sill level with the chat header's beam.
  core.css (both editions) on `[data-slot=sidebar-inner] > div > div:first-child` (the 52 px top bar). +659 chars in
  each edition: full 41,985, lite 15,996 (flat 19,190). Toggle icon on the sky 9.28:1 (brightest ring pixel); light ==
  dark 0 px; check.js 0 invalid, l3Lost 0 in full and lite. Capture `demo/textures/sidebar-night-window.png`.
  Moved into the artwork slot (Roger: "posa'l a lloc"; Environment identification = nightly): the app draws its own
  `.sidebar-stage-backdrop` only for built-in palettes (`sidebarArtwork: true`); a custom CSS theme always falls back
  to the "Nightly" pill (`Et()` in useSettings). So the window now covers the slot itself: `night` is 128x50 (256x100
  px) on `[data-slot=sidebar-inner] > div:first-child`, top bar + search row, sill under the search row.
  Search (full only): rests as a glazed magnifier tile (28 px, 2 px margins keep the 32 px row, list top stays 100);
  the invisible input covers the tile, so click/Tab/shortcut focus it; focus or a query opens the recessed field, an
  empty blur folds it back. Magnifier 8.90:1. Full 42,761 (flat 49,143: the flat fallback is nearly full), lite 16,146.
  Logo (Roger: "treu el rètol de fusta … blanc eteri, flotant en el cel"): no plaque; white `#fbfaff` with a moonlit
  halo (two drop-shadows) and a 2 px drift (`sk-float`, 3.2 s alternate; off under reduced motion), focus outline
  cream. "Code" 12.33:1 on the sky (6.70 against the halo's brightest pixel); light == dark 0 px. Full 42,941
  (flat 49,348).
  Rebased on main 7de285d (house menu card, rename, Usage, changed-files board): full 47,590 nested (flat 54,403;
  a flat build no longer fits 50,000), lite 16,183. check.js 0 invalid / l3Lost 0; scan.js only the decorative ticket
  stains; light == dark 0 px in sidebar and header. PUBLISHED locally 2026-11-17 as `dave-the-viber` (server file =
  build, sha256 fb876c81…); previous live file `final2/published-before-2026-11-17-nightwindow.json` (= main's build).
  At 02:38 another thread published main f377750 (ORDER header fix) over it; main was then fast-forwarded to this
  branch (91b8af1, pushed to GitHub) and republished: live = main build, sha256 f89ff65e…, full 47,637, with both
  changes; previous live file `final2/published-before-2026-11-17-nightwindow2.json`. Public captures: only
  `night-sprite-4x.png` and a crop of the sidebar top above the tickets (no thread titles); the 7 captures of the
  first textures commit were already public and show real thread titles.
  History purge (2026-11-17 03:25, Roger): OCR (macOS Vision, full image + 3x tiles) found client names / real
  thread titles in 114 screenshots (council2, demo, demo/frames, demo/v2, demo/verify, demo/menus, demo/textures,
  final2, v1/final). Each got its private text pixelated (same path and size), re-OCR finds none of the terms;
  `git filter-repo --blob-callback` rewrote main, force-pushed with lease (3188acb -> 194e680; only PNG blobs
  differ). Local main moved with `reset --keep` (other threads' WIP intact), Mac mini clone reset + gc. GitHub may
  keep old commits reachable by SHA until its GC; no forks. Tool scripts: scratchpad only.
  Desktop titlebar (Roger: logo closer to the collapser, centred between it and the moon; history keys after the
  moon): rules keyed on `[aria-label="Go back"]` (desktop only), +622 chars. Real desktop app (relay capture):
  icon 98.5-111, "T3 Code" 118-173.5, moon ~183-203, keys 214.5+. Web unchanged (logo x 52). Full 49,789 of
  50,000. PUBLISHED locally; previous live file `final2/published-before-2026-11-17-desktopbar.json`.
  Size cut (Roger chose the measured cuts): the 8 collapsed-sidebar bubble selectors became one `--sk-bub: none`
  on `:root:has(collapsed sidebar)` read by the hosts' `display` (-597, full 49,192). Computed display/left/top of
  all 8 hosts equal old vs new, open and collapsed; check.js 0 invalid. The "raw <> in data URIs" item is obsolete
  (no SVG URIs since the WebP pass); single-use hex vars (~-150) not applied (scope risk, small gain).
  Not done: the terminal (the web preview cannot open it; xterm paints its own `#11131a`). The fish tank in Settings'
  side nav was fixed on main (scoped to `sidebar-inner`). Found, not mine: the thread details card's muted rows are 3.55-4.08:1 (same before and after).
- Open ticket off the peg (2026-11-17, Roger: "el ticket obert separat de l'agulla, desplaçat a la dreta, sortint una
  mica de la barra lateral"; published locally, previous live file `final2/published-before-2026-11-17-offpeg.json`):
  the current ticket gets `translate: 20px 0` (320 ms, same curve as rotate), so it leaves the peg (12 px gap) and its
  right edge sits at 263 px, 8 px past the 255 px sidebar. To avoid the clip, the sidebar scroll root gets
  `overflow: visible` and the viewport `margin-right: -12px; padding-right: 12px` (ticket column width unchanged, no
  horizontal scroll). Only under `[data-state=expanded]`: a collapsed offcanvas sidebar showed 7 px of the slip at the
  screen's left edge. The app's resize rail (`sidebar-rail`, 247..263 px, z 20) took clicks on the slip's last 16 px,
  so the open slip's row gets `z-index: 21`; that needs the scroller's mask removed (a mask is a stacking context; it
  was a 12 px bottom fade under the fish tank, diff = only that band), and the footer gets `z-index: 22` (extras.css)
  so the open slip still scrolls into the water. Hit test on the live file: 0 px of the slip lost to the rail.
  Checked: check.js 0 invalid, l3Lost 0, no hover overlap; light == dark on the ticket (0 px; the app's own sidebar
  border differs, alpha 0.10 vs 0.08, before this change too); bubble follows the ticket. Side effect: the open
  slip's drop shadow falls 1-2 px over the next peg. Not checked: desktop app, mobile sheet sidebar.
  Roger: only the first recent overhung, the others were clipped. Cause: rows have `content-visibility: auto`
  (paint containment clips to the row); only bubble rows had `visible`. The open row now gets `visible !important`.
  Checked on a non-bubble 5th row: clipped at 247 px before, paper to 263 px after; check.js 0 invalid, l3Lost 0.
- Sync + Mac mini (2026-11-17): this folder is a public GitHub repo, https://github.com/rgrvlsk/dave-the-viber
  (`demo/video.mp4` is git-ignored, 64 MB). Clone on the Mac mini: `~/.t3/projects/dave-the-viber`. The full edition is
  installed in the Mac mini's main T3 Code, still as `~/.t3/userdata/themes/pixel-sushi-rail.json` (older build). Pending: install it as
  `dave-the-viber.json`, activate it there and remove the old file once the CSS perf job below finishes (it measures this skin).
  A Claude Opus High thread on the Mac mini (project t3code) profiles the CSS cost; its work and `REPORT.md` go to
  `/Users/roger/t3code/.css-perf/` on the Mac mini (untracked via `.git/info/exclude`).
- Model mark sync (2026-11-16, Roger: on 2-line tickets the model icon moved out of sync with the keys; published locally
  as a full publish from src2/, so the fish tank is live too; previous live file `final2/published-before-2026-11-16-modelsync.json`):
  the base rule for the absolute model mark (core.css, "With no meta line") had specificity (0,5,4), above the hover
  rule (0,5,3), so its `140ms ease-in` transition also ran on hover (no 300 ms delay, other curve). Fix: wrap
  `:not(:has(...))` in `:where()` → (0,4,3). Live check: hover mark transition = keys transition
  (`0.18s cubic-bezier(0.2,0.9,0.3,1) 0.3s`), leave both 140ms ease-in; check.js 0 invalid, l3Lost 0.
  Leave curve (Roger: "la tornada no és fluïda"): mark and keys were in sync, but `140ms ease-in` stopped at
  full speed (5.5 px in the last 20 ms). Now leave = `160ms cubic-bezier(0.2,0.9,0.3,1)` (entry curve), keys hide at
  160 ms; last 20 ms = 0.1 px, gap mark–key 21 px in every step (paused WAAPI stepping, background tab paints no
  frames). Previous live file: `final2/published-before-2026-11-16-leavecurve.json`.
- Fish tank (2026-11-16, Roger: "peixera amb algues, bombolles i coralls"; published locally with the model mark sync): the footer's wall
  strip is now an aquarium 70 px tall (`sidebar-footer::before` tank: lacquer rim + gold edge, surface line, 3 kelp
  in two sway frames via discrete `--sk-w1/--sk-w2` keyframes, branch + brain coral, sand; `::after` life: koi there
  and back (`fish_l` = mirrored token) and 3 bubble columns, `background-position-x/-y` keyframes). It rises 56 px over
  the ticket list (footer `overflow: hidden` removed), so tickets scroll into the water; `sidebar-content` gets
  56 px bottom padding so the last ticket rests above it. Water tint is dark cyan (darkening keeps contrast better
  than a mid blue): read project ink at the surface 4.80:1 (mid-blue tint gave 4.10). Deeper text (kelp/sand zone)
  goes below 4.5 by design. Light == dark (0 px). check.js 0 invalid, l3Lost 0. Full 37,225 → 39,748 chars; lite
  unchanged. Sprites `weed_a/b`, `coral`, `brain`, `sand`, `bubbles` in `src2/sprites/`. Preview `demo/fishtank.png`.
  Unverified: reduced motion (fish parks off-screen, bubbles freeze), desktop app, narrow/collapsed sidebar.
- Weights (2026-11-16, Roger): ticket titles bold 700; unread keep the full ink, read fade to `--sk-read`
  (65%, 75% on kraft: the 4.5:1 floor; hover/focus give the full ink back). Project line roman 400.
  Live title 5.05 cream / 5.02 kraft. Live file is a hotfix (`final2/hotfix-weights.json` = the pre-change
  live file + these rules appended), because `src2/` also holds another thread's unpublished hover-key
  transitions. The next full publish from `src2/` carries these rules. Previous live file:
  `final2/published-before-2026-11-16-weights.json`.
- Paper tint (2026-11-16 22:30, published locally 2026-11-16 together with the nesting and WebP passes): tickets with a coloured stamp
  get 10% of the stamp ink on their paper (`--sk-t` set by `:has()` in extras.css, `--sk-bg` in core.css; hover now
  sets `--sk-paper`). Grey Waiting and no-status tickets stay cream. Full-only (+643 chars; lite +39).
  Checked: Dish! #e6e4d1, Input #e7e2d9, pinned Input #c8aa86; project text ≥ 5.55, stamp 5.64; light == dark.
- Timer (2026-11-16 22:00): the status timer (`span[aria-hidden]` after the label) has `text-transform: none`,
  so the stamp reads "WORKING 26s". Previous live file: `final2/published-before-2026-11-16-timer.json`.
- Full edition `out2/full.json` / `full.css`: **45,469 chars** nested, 51,803 flat (OVER the limit if a flat build is ever needed) (limit 50,000, for t3skins.dev).
- Lite edition `out2/lite.json` / `lite.css`: **15,374 chars** nested, 18,568 flat (limit 20,000, for t3themes.com). Sidebar only.
- CSS nesting (2026-11-16 21:45): the minifier nests consecutive rules with a shared selector prefix, never reorders
  them, and refuses output that does not expand to the flat CSS. With `--sk-notch`/`--sk-plank`/`--sk-board` and
  `a / b` → `a/b`, on the same sources: full 44,260 → 38,521, lite 19,682 → 16,540. Proof: Chrome CSSOM leaf rules
  equal; computed style of all ~4,250 elements + ::before/::after equal (full dark+light, lite dark); pixel diff 0 in
  dark and light for both editions; `fx/check.js` 0 invalid (it now checks nested blocks at every depth). App filter
  `xi()` keeps nested rules (Electron 44 / Chrome 152). Unknown: whether the t3themes.com / t3skins.dev importers
  accept nesting; set `NEST[edition] = False` for a flat build (flat sizes are printed; lite flat has ~300 left).
- Bubbles (2026-11-16 22:00): every ticket that needs you gets a bubble, not only the first of each kind
  (Roger: a 2nd Input ticket kept its stamp). 8 page-level hosts: Approval and Input ×3 (`html::after`,
  `body::after`, `main[data-slot=sidebar-inset]::before/::after`, `[data-workspace-area=composer]::before/::after`),
  Request and Woke ×1 (conversation `::before/::after`). A 4th ticket of one kind keeps its stamp. Hosts with
  no anchor are NOT hidden by `position-visibility`: the `-300px` anchor fallback parks them off-screen (keep it).
  Ink centred on the white body (`50% calc(50% - 2px)`; it sat 5 px low and touched the bottom edge).
  Full 40,564 css chars; lite 16,579 (only var renames shift). Previous live file:
  `final2/published-before-2026-11-16-bubbles.json`.
  Missing bubble report (2026-11-17, Roger's screenshot: an Input ticket with no bubble and no stamp). The stamp is
  hidden on the first 3 tickets of a kind whether or not the bubble paints, so a failed bubble leaves no signal.
  Not reproduced: with tickets in the viewport, Input bubbles 1–3 (incl. the composer host with a question open)
  paint. Cause unknown. Roger chose to keep only the bubble; investigate when it repeats. Then capture at once:
  screenshot, sidebar scrollTop and collapsed state, ticket index of that kind, open thread, and the host's
  computed `display` / `left` / `top` / `position-anchor`.
- Footer (2026-11-16 22:30, council Opus + Sol, Opus design chosen): wall strip 0..14 px (koi), plank 14..30 + 2 px
  shadow, keys on the brown front with 6 px above/below (footer 70 → 74 px; before, the keys overlapped the plank by 2 px).
  Footer keys are slip-paper pixel keys (ink glyph 15.3:1, hover lamp `#ffdf9e`); the desktop update button
  (`li.ml-auto > button.size-8`, not a menu-button) is the same key in gold (10.2:1) with a square ink dot.
  Cream focus ring 2 px outside. Light == dark (0 px in the footer). Full +1,202 chars (json 46,026). Not tested in
  the desktop app: real update states (progress ring, downloaded badge), other footer pills.
  Previous live file: `final2/published-before-2026-11-16-footer.json`. Sol's alternative (brass keys on the wall,
  counter at the bottom): `council2/footer-sol.md`.
- Key hitbox (2026-11-16 22:50): the keys span gets `z-index: 31`. Before, line-3 content painted over the keys and
  took the clicks: on no-branch rows the absolute model mark (its hover padding covers the keys) and the app's
  `z-30` model span. Hit test (`elementFromPoint`, 1-px grid, real hover): Settle 155/396 → 320/320 px. `check.js`:
  0 invalid, no overlap, l3Lost 0. Previous live file: `final2/published-before-2026-11-16-hitbox.json`.
- Hover keys (2026-11-16 21:40): Snooze/Settle/Discard are pixel keys in the peg colours (gold/green/red, 1-px
  outline, clipped corners, bevel, ink sprites `woke`/`settle`/`discard`; icon contrast 5.5–10.2). Line 3 no longer
  hides anything on hover: it gets `padding-inline-end: var(--sk-actions)`, so the branch truncates and the PR number
  and model mark move left (before, PR rows lost the PR number: line 3 starts with an empty span there). The
  no-branch model mark moves left the same way. `fx/check.js` reports `l3Lost` per row (0 expected; old CSS gave 6).
  Previous live file: `final2/published-before-2026-11-16-keys.json`.
  Keys slide (2026-11-16 22:05, Roger): keys centred on line 3 (wrapper `margin-top` removed; key, PR and model
  centres all at 66.8 px). After 300 ms the keys slide in from the paper edge (`translate: var(--sk-kx)`, wrapper
  `clip-path: inset(0 -0.3125rem 0 0)`) on the same 180 ms curve as the line-3 padding, so they push the PR and model
  marks with a constant 7 px gap (measured per frame); out: 140 ms ease-in, then hidden. Focus/menu: instant.
  `--sk-kx`/`--sk-kt` are the key offset/transition; `--sk-t` is the unrelated status tint.
  Published locally 2026-11-16 ~22:05 from the current sources (a 22:00 publish by another session had dropped the
  slide; that file is `final2/published-before-2026-11-16-slide.json`). Parallel sessions: rebuild from sources
  right before publishing, and diff the live file against the build first.
- Pinned tickets (2026-11-16 21:30): kraft paper `#d9b585` (hover `#e2c398`, edge `#b08a58`), the app's
  `svg[aria-label=Pinned]` hidden, notes ink 82% (read title 5.02:1, project 6.33:1). Status stamps keep a cream
  label via `--sk-stamp` (stamp 6.78:1). Pixel diff vs old build: only pinned rows change; light == dark.
  Previous live file: `final2/published-before-2026-11-16-kraft.json`.
- data: URI pass (2026-11-16 20:35): sprites 9,538 → 7,961 chars in full (4,131 → 3,721 lite). Each sprite takes the
  shortest of filled rects or 1-px strokes on a half-pixel-shifted viewBox (`sprites.doc`); `<`/`>` stay unescaped;
  `woke` lives once in `--sk-i-woke` (it was emitted 3×: the minifier's `-webkit-mask` drop missed `{{token}}` values,
  now fixed). Pixel diff of all 35 tokens × 5 scales × bg/mask, old vs new: 0 px. Reference render: `final2/sprites.png`.
  Previous live file: `final2/published-before-2026-11-16-uri.json`.
- WebP pass (2026-11-16, after the nesting pass): sprites are lossless WebP (`sprites.webp()`), rendered with
  `image-rendering: pixelated` on `:root` (inherited) and `auto` back on `img, video, canvas`; the per-rule pixelated
  lines and the `[data-workspace-area=conversation] *{auto}` reset are gone. Full 41,782 → 36,749, lite 16,590 → 14,291.
  Unrotated sprites match the SVG pixel for pixel (5 scales, bg + mask). On tilted slips the SVG was resampled smoothly;
  WebP stays crisp (~9.5k px differ on the live sidebar: tear edges, status icons, peg 1 row). check.js equal before/after.
  Unverified: Safari/Firefox. Baseline: scratchpad `pre-webp/`.
  PUBLISHED locally 2026-11-16 together with the nesting pass and the paper tint (Roger approved);
  previous live file: `final2/published-before-2026-11-16-webp.json`.
- Both pass `node tools/t3skins-validate.js out2/<edition>.json`. Nothing published to any gallery (Roger's rule).
- Last council (defect hunt on the live demo): Astra 7.5, Fable 7.0 → fixes applied; earlier design rounds R6:
  Fable 9.1, Astra 9.2. Fable's size pass applied (items 1, 3, 4, 5); pixel diff before/after = 0.

## Video and captures
- `demo/v2/` (2026-11-16, after all fixes): video.mp4 (2 min 46 s, 1440 px) + 12 PNGs + sheet.png, recorded via the tunnel.
- `demo/video.mp4` (3 min 24 s) + 21 PNGs: T3 Code dev (origin/main b0f0c44d) on the Mac mini with the theme,
  dev-replay scenarios. Recorded BEFORE the defect fixes. Contact sheets `demo/sheet01-03.png`.
- `demo/verify/*.png`: after the fixes (question + Snoozed dark, hover dark, code light).
- `final2/`: latest published JSON/CSS plus reference captures (sign, search results, pot frames, question).
- States the dev demo produces: Approval, Input, Working, Done ("DISH!"), Settled, Snoozed. Not produced:
  Request, Waiting, Limited, Failed, Woke (tested earlier on the live app by relabelling status chips in the DOM).

## Source layout and build
- `src2/core.css`: shared rules (lite = core minus `/*full*/ … /*/full*/` spans, which may sit inside rules or
  selector lists). `src2/extras.css`: full only. `{{token}}` = sprite data URI; art in `src2/sprites/*.png`
  (read by `png()`), palettes/tokens in `src2/sprites2.py` and `tools/sprites.py`; exact output images in `out2/sprites/*.webp`. `src2/colors.json`: roles (same for light and dark variants).
- Build: `python3 -I tools/build2.py $D` → `out2/` (deterministic since 2026-11-16 20:15: vars renamed by chars saved, name as tie-break). The build minifies both editions (no comments, vars renamed
  `--sk-*`→`--kX`, rgb()→hex8, unquoted attrs/fonts, drops `-webkit-mask*`), and REFUSES unbalanced braces and
  `:has()` nested in `:has()`. Sprite paths are merged rectangles; the build asserts pixel coverage.
- Careful when editing with scripts: `{{token}}` contains `}}`, so never slice a rule with `index("}")`
  (it broke the CSS twice); replace exact strings instead.
- Publish: write `out2/full.json` to `~/.t3/userdata/themes/dave-the-viber.json`, then
  `t3_theme_set themeId: "dave-the-viber"` (no theme payload). Verify the server file equals the build.

## How to test (do all before publishing)
1. Static server for the folder: `python3 -I tools/serve.py $D` in the background (CORS, port 8765).
2. Open the live app in T3's built-in browser: `preview_open http://127.0.0.1:3773/<env>/<thread>` (open=false,
   reuseExistingTab=false). Load the injector and inject without publishing:
   `const f=eval(await (await fetch('http://127.0.0.1:8765/fx/inject2.js?'+Date.now())).text()); await f('full')`
   (also emulates the colour roles). Then:
   - `fx/check.js` (eval it): parse count (written == parsed), 0 invalid, 3-line layout per row, contrast
     (title ≥ 7.0, project 6.7, stamp 5.6, sprite 6.6 today), hover buttons never overlap the status.
   - `fx/scan.js`: whole-page text contrast; it cannot see gradients, so for the wall/lamp/wood use
     `python3 -I tools/pixcheck.py <screenshot.png> boxes.json` (pixel-sampled, border-ring background).
   - OS light vs dark: `preview_set_appearance light|dark`; the look must be identical.
   - Pixel diff for refactors: freeze motion with an extra sheet
     `*,*::before,*::after,html::after,body::after{animation:none!important;transition:none!important}`,
     screenshot old vs new, compare with PIL (expect 0 differing pixels).
   - Screenshots sometimes capture before content-visibility rows paint: retake if the sidebar is empty.
3. Pending question UI: spawn a Haiku child that calls AskUserQuestion once (single + multi select), open its
   thread in the preview, inject, inspect `[data-composer-banner-surface]`, then `task_cancel` it. Ask Roger
   not to answer it.
4. Desktop app checks: Luna relay per the `checking-interfaces` skill (bundle id `com.t3tools.t3code`);
   a look script lives in the old scratchpad pattern (getAXStateAndScreenshot → files).
5. Mac mini dev demo (all replay states): `ssh rogerflix` is the Mac mini (linked env "Mac mini de Roger",
   id fa3bab2b-…, project `t3code` id `mcp:d285ab1c-407a-4efb-85a3-5ddb6366a403`).
   - Worktree `/tmp/t3code-theme-demo` (detached origin/main), dev home `/tmp/t3code-dev`, server
     `http://localhost:7508` (started with `vp run dev --home-dir /tmp/t3code-dev`, pid in /tmp/t3code-theme-dev.pid).
   - Update the theme there: `scp out2/full.json rogerflix:/tmp/t3code-dev/userdata/themes/dave-the-viber.json`
     then `ssh rogerflix 'cd /tmp/t3code-theme-demo/apps/server && export PATH="$HOME/.local/share/vite-plus/bin:$PATH"
     && node --experimental-strip-types src/bin.ts theme set dave-the-viber --base-dir /tmp/t3code-dev'`.
   - Its built-in browser is already paired; drive it with a Luna relay on the Mac mini (delegate_task with
     target.environmentId + projectId) running preview_* tools; copy captures to /tmp/t3code-theme-demo-out and
     `scp` them back. Pairing from this Mac through an SSH tunnel did not complete (token consumed, cookie on
     localhost); `node … src/bin.ts pair --base-dir /tmp/t3code-dev` mints a fresh 5-minute token if needed.
   - Do not touch /Users/roger/t3code (main checkout) or the Mac mini's ~/.t3/userdata.
   - BEST WAY (works, 2026-11-16): drive it from THIS Mac. Tunnel in the background:
     `ssh -N -o ExitOnForwardFailure=yes -L '127.0.0.1:7508:[::1]:7508' rogerflix` (quote the brackets in zsh),
     mint a token (`… src/bin.ts pair --base-dir /tmp/t3code-dev --ttl 10m`), then `preview_open
     http://localhost:7508/pair#token=…` with profileId "incognito". Full access: Stop shows, prompts can be sent.
     Three Luna relays on the Mac mini failed (stale aria refs, no shell, appearance error); do not use relays.

## Owner rules (keep)
- Row layout: line 1 title alone; line 2 project + status; line 3 branch + model; no wrapping; hover buttons never
  cover the status. Approved exception: calling tickets show the status as a bubble beside the ticket.
- Text ≥ 4.5:1, icons ≥ 3:1 at Appearance contrast 165; status distinguishable without colour; reduced motion
  respected; visible keyboard focus; no @import/image-set()/src(); url() only data:/#id; no nested :has().
- One look in light and dark OS modes. Round radios and square checkboxes in questions must keep their shape.
- Hover only straightens tickets (no lift). The thread detail popover covers the bubbles (wanted).
- Roger answers in Catalan, short sentences, result first. Ask before any gallery publication.

## Open items
- Ticket move to the Working shelf shows a clipped remainder/jump (app animation; left alone).
- Breadcrumb emoji is part of the project name (CSS cannot remove it).
- Unapplied size items (if room is needed; applied 2026-11-18 size pass for Specials, see State): the ~40
  non-guarded `!important` flags whose rules match nothing in the tested states (Stop, terminal drawer, dialog
  title, primary buttons, header monogram/favicon variants, focus outline, question banner); raw `<>` in data URIs (~-500, risky). Sprites are already
  minimal lossless WebP. Rejected with numbers: reordering rules to nest more
  (-418/-159, cascade risk), one merged `border-radius:0!important` rule (+753), `[class*=status-slot]` and
  `[class*=p\/sidebar-s]` (match other `group/...` classes), suffix matches on generic names (`r-host`,
  `r-footer`, `r-inner`, `r-inset`, `w-card`, `^=conv`).
- Mac mini dev demo removed 2026-11-25 (Roger approved): its `vp run dev` processes stopped (by pid; the Mac mini's own
  T3 Code Nightly kept running), `/tmp/t3code-theme-demo` deleted and pruned from `~/t3code`. `/tmp/t3code-dev` (dev
  home) kept. To use it again, recreate the worktree and server as in "How to test" step 5.
- History: `LEDGER.md` (hillclimb ledger), `council2/BRIEF-R*.md` (council briefs), `v1/` (first theme sources).


## Context controls on the counter (2026-11-17)
- Context strips are absolute below the pad, so they no longer lift the paper off the plank. Controls use dark ink
  on the chat counter's lighter wood front (#b9783d), with opaque icons, a light hover and an ink focus outline.
- Build + both gallery validators pass; lite unchanged; ink/front contrast 5.31:1. Activated on Roger's MacBook
  after approval. Desktop capture confirms the paper touches the plank and the visible context controls are dark.
  Built-in browser: existing thread and blank draft both have pad bottom = plank top, y 840 at 1440x900.
  Draft shows Current checkout, main and Full access in dark ink; all fit at 900x700 too. Bar and context-control
  bands have 0 differing pixels between light and dark captures. Test tabs closed; no prompt sent.
  The rewritten change commit is 194e680 (formerly c598606). Concurrent titlebar/bubble publishes preserved;
  latest installed CSS validated at 49,192 chars. Private QA captures stay outside the public repository.

## Sidebar facade resize (2026-11-23)
Local edition only (`/*bg*/` span). Commit on branch `codex/facade-busts`; installed in this instance.
- The facade rule is generated from the box width B, not `--sidebar-width`: the app sets that variable only when a
  drag ends (during the drag it writes inline `width` on `sidebar-gap` and `sidebar-container`), and the desktop app
  can hold a stale value. In `background-size`, 100% = B; in `background-position`, 100% = B - the layer's width.
  Thresholds are therefore box widths (sidebar width - 1 px border). The collapse key uses `anchor(--sk-sidebar right)`.
- Sequence (R = left reserve: 66 px web Nightly pill, 76 px desktop green window key): at the minimum width BRANCHO is
  centred between R and the edge; it follows the edge until the sign with both fish fits with 8 px each side, then
  stays put with the whole facade. Fish from R + 188, first chochin R + 183, SUSHI's diamond plates from R + 209 (16 px
  each, halo grows with them), letters R + 273, f.k.a. T3 Code plaque R + 429; a chochin every two bays once clear.
- Colours: images and gradients go through the same colour conversion on screen; plain CSS colours do not. Seams
  with the header use the noren sprite's source colours (#8a5a2b rail, #ffb060 dashes).
- Council (Fable High + Opus High, 9 rounds): Fable 8, Opus 7 at the end; Roger closed the rounds on Fable's verdict.
  Owner decision (2026-11-24): "f.k.a. T3 Code" shows only on wide sidebars, not at the default 256.
- Captures in a background preview tab: timers throttle, so use synchronous evals (set the width, replace the sheet,
  force layout) and kill the neon animation with an override sheet instead of waiting for it.

## The bill: thread details card (2026-11-24)
Local edition only (`/*bg*/` block "Local edition: the bill" in `extras.css`); full has no room (49,996 / 50,000) and
keeps the navy order board. Local 79,242 chars. Installed on this MacBook at Roger's request, thermal layer included
(Mac mini not updated).
- Roger asked for a restaurant bill without glare. Fable Medium consult: the bill is the right metaphor (the thread is
  the order slip, this card is its bill) but only as cool thermal paper on a dark tray; warm paper would read as a
  dim menu card. Fable's runners-up: lacquer bento box (jubako), wooden menu plaques (kifuda). Roger saw the bento
  prototype beside the bill and kept the bill (scratch CSS only, not in the repo).
- Look: paper #c8cdc4 → #bcc2b7 (luminance 0.50-0.60; slips 0.90), black lacquer tray #1d1517 with a gold hairline,
  printed head "BRANCHO SUSHI" / "*** BILL · お会計 ***", dashed rules between sections, dot-matrix meters with a red
  pen tick for the pace, Context as the TOTAL (double rule, bold mono), "THANK YOU · COME AGAIN" over a zigzag cut.
  Brand marks print in the ink (grayscale filter).
- Type: no condensed mono exists on macOS (SF Mono, Menlo, Monaco, Courier, PT Mono, Andale Mono: all 0.60 em) and the
  app ships only Inter. Roger's MacBook has the user font IBM 3270 Narrow (0.488 em); the Mac mini does not. Roger
  chose the hybrid: Inter labels, 3270 Narrow for the printed parts (slip title, section heads, figures, TOTAL,
  thanks) with `font-size-adjust: 0.547` (3270 x-height 0.476 → Inter's / SF Mono's), so the fallback is unchanged.
  Rejected: 3270 everywhere (thin, spaced strokes); embedding it as a data: font (est. 10-15k chars, unmeasured).
- Curvature (Roger asked for "a shader"): a cylindrical light gradient across the paper plus sides that curve in ~3 px
  towards the ends (ellipse mask 50% x 240%, `mask-composite: intersect, add, add` with the strip and teeth). Static
  gradient + mask instead of an SVG displacement filter like `{{water}}`: text keeps its pixels, no re-render cost.
- Thermal print (Roger asked the shader for it): paper `::after` over the print with `mix-blend-mode: lighten` in
  #9ca199, at or under the darkest paper, so blank paper keeps its pixels and only ink lifts. Layers: noise grain
  (`{{thermal}}`, feTurbulence thresholded, 96 px stitched tile, built in `build2.py`) and two dead-dot streaks at 37%
  and 71%. Ink-median contrast (scratch `inkcheck.py`): median -2.8%, worst -26% on the tiny "…" icon; pixcheck
  unchanged (text ≥ 5.00, icons ≥ 4.78). A head-pressure fade to the right was dropped: it cost the right column 25%.
- Hooks: the tray needs `[data-thread-details-panel] [data-thread-details-card]` to beat the order board's `:is()`
  (0,2,0). Context's only hook is its English `aria-label="Context window"`. The app's hover plates are layered
  `!important` black 3.5% / white 8%: the card re-inks `--color-black` / `--color-white` so both modes match.
  Narrow windows open the card in a popover (`data-thread-details-panel="popover"`, inside a menu-card popup): the bill
  drops the popup's stock and frame and undoes the menu cards' pink label on the branch. Full still shows that pink
  branch label in popover mode (pre-existing, no room to fix).
- Checks (built-in browser, 1280x800, all six sections on): check.js 0 invalid; pixcheck text ≥ 5.00:1, icons ≥ 4.78:1
  with the curvature shade (disabled rows 2.8:1, exempt); light vs dark 0 differing pixels outside the live context number and the overlay
  scrollbar, hover plate equal within 1/255; popover mode at 900x700 seen. Desktop app not checked.

## Unsent drafts: pages on the order pad (2026-11-25)
Local edition only (`/*bg*/`: block "Local edition: unsent drafts" in `extras.css`, plus `/*bg*/` selector spans in
`core.css`); full has no room (49,996 / 50,000) and lite/full stay byte-identical. Local 83,003 chars.
- App DOM (new): unsent new-thread drafts list above the rail as `li > [data-testid="sidebar-draft-row"]`
  (`data-sidebar-row="draft:<id>"`, `aria-current="page"` on its route) > `div.relative.z-10` > line 1 [lucide
  square-pen, project mark (img or `[data-slot=project-monogram]`), name `.flex-1`, `.ml-auto` > Discard button +
  jump hint], line 2 [prompt]; then one `li[data-testid="sidebar-draft-divider"]`. No `data-thread-item`.
- Look: a page still on the composer's order pad, hung on a nail: red cloth binding, perforation, blue ruled lines,
  the prompt handwritten in pencil on line 1 (Noteworthy Bold, a macOS system font; Bradley Hand, then the rounded
  face), the project on line 2 in the tickets' table type, the pencil (`pencil.png`, 30x6, 2x) on line 3, 5 px past
  the left edge. Sent, the page becomes a printed ticket on the rail. The pages' rows paint the twine like ticket rows
  and the app's divider is hidden, so the twine runs from the top of the list (Roger, 2026-11-25); pages get no peg.
- The stain is placed from line 2 (it holds the Discard key's containing block): `top: 2px` centres it on the paper
  under the binding (centre 43 of 78 px; Roger asked for it centred).
- Consistency with tickets (Roger, 2026-11-25: an icon in front of the project was inconsistent): the project mark is
  the tickets' stain, Discard is the tickets' red key at the end of line 3 with the same 300 ms delay, the page you
  are on gets the akane frame, keyboard focus the dashed ink outline. These reuse the ticket rules through `/*bg*/`
  selector spans (paper/ink tokens, table type, stain x3, key container, key, hover, active, focus, sprite, colours).
- Checks (built-in browser, 1280x800): check.js 0 invalid; pixcheck pencil text 8.63:1, project 6.88:1, Discard
  icon 5.56:1; light vs dark 0 differing pixels in the pad; rest, hover, active, focus, jump hint (⌘1 on line 2, like
  the tickets'), sidebar at 13rem and 24rem seen; monogram and two pages seen on a DOM clone (the preview's New thread
  button opens the command palette). Computed-style A/B/A of 09ab6b5 vs this build (1,821 elements, drift 0): outside
  the draft rows only layout follows (list 9 px shorter, bubble anchors, one minified anchor name); scan.js flags the
  same 19 texts before and after, none on the pad. Rows have no slim variant (app source). Desktop app: theme seen
  loaded; no draft was open, so the pad itself was not seen there. App source (Mac mini `~/t3code`,
  `SidebarDraftBlock.tsx`) puts a `span.sr-only` first in the row; the `> div` selectors hold with and without it.

## Drinks menu on the app's row grid (2026-12-05)
- Bug (Roger's screenshot, desktop Nightly 0.1.14-nightly.20261204): in the project picker, Add project and the
  environment list (This device / Mac mini), titles showed two letters ("Ma…") and descriptions wrapped one word per
  line. Cause: the app now wraps each `command-item`'s icon, title and description in one grid span
  (`grid-cols-[auto_minmax(0,1fr)]`); the drinks rule `[data-slot="command-item"] > span:first-child { & > * {32x32} }`
  hit that grid and sized all three cells 32x32. The Mac mini (Nightly 20261127) still has the old DOM.
- Fix (`extras.css`, drinks block): the glass is `> span:first-child:has(> :only-child)` (old one-child icon box) or
  `> span:first-child > :first-child:not(:only-child)` (the grid's icon cell, `grid-row: span 2`). No class names,
  per the app's theme guide (`t3_theme_read`: class names change between releases).
- Checks (built-in browser, 1280x800, local edition injected, then installed): project picker and Add project rows
  are icon 32x32, title 460-500 px, description one line; check.js 0 invalid. The environment list uses the same row
  type; it was not reachable in the web preview ("This connection cannot browse host folders").
- Size: full is 50,102 chars. Roger: ignore the 50,000 cap; `LIMIT["full"]` is now 100,000 (the app's). The vendored
  t3skins validator rejects full; a gallery publication needs 102 chars cut or a higher gallery limit.
  t3skins.dev itself was offline on 2026-12-05 ("This deployment is temporarily paused" in Helium; HTTP 402 to fetch).
- Deployed: this Mac (`t3_theme_set`) and the Mac mini (`dave-the-viber.{json,webp}`, backups `*.bak-2026-12-05`
  on both; the Mac mini shows it after a reload or theme switch).
- Bill separators (same app update): the app's rule between details sections moved from `section` to its new
  `[data-thread-details-unit]` wrapper, so a solid line showed under each dashed rule. The bill now clears
  `border-top` on both (local edition only, like the bill). Deployed here and on the Mac mini.
- Sweep after the update (2026-12-05, `fx/sweep.js`, new): theme hook names (classes, `data-*`, `aria-label`) checked
  in the app source of both Nightlies (blobless clone of pingdotgg/t3code, tags `v0.1.14-nightly.20261127.5359` and
  `…20261204.5719`, 2,052 commits): none removed. Both breaks were structural, so the sweep runs the live rules instead:
  331 of 491 matched across draft, thread, palette (picker, root, Add project, themes), model picker, settled shelf,
  settings and usage, all seen as screenshots too. No further break seen. Not visited: question banner, slash-command
  drawer, terminal, changed files, statuses other than Input, snoozed shelf, provider update pill, drag.

## Paper hovers and the Working fade (2026-12-08)
- Bug (Roger's screenshots, desktop Nightly 0.1.15-nightly.20261207.5864): hover and highlight were dark brown
  (#564a43) with dark ink on every cream surface (composer model button, drinks menu row under the pointer, menu
  cards); the Working ticket was grey. Causes, both app changes in 0.1.15: (1) `bg-accent` and all its variants now
  paint `var(--contrast-accent)`, which the app computes at `:root` from the night accent (#3a2a26, mixed toward the
  foreground by the Appearance contrast boost), so the theme's per-surface `--accent` no longer reached it. The pointed
  drinks row gets `bg-accent!` only while hovered. (2) Quiet rows (`qp()`: not unread, woke, active or selected) that
  are working get `opacity-70`: the paper showed the wall through.
- Fix: each of the 5 scopes that re-inks `--accent` (composer pad, command drawer, menu card, specials board, context
  strip) also declares `--contrast-accent: var(--accent)`; the ticket rule in `core.css` sets `opacity: 1` (unlayered,
  beats the layered utility; app animations still win). Both app versions work: `--accent` stays.
- Checks (built-in browser, 1280x800, installed theme before, local and full injected after): `fx/accentscan.js`
  (new) low-contrast hovers 8 → 0 on the page (1.24:1 composer controls, 1.41:1 context strip) and 0 with the drinks
  menu and specials board open; pointed drinks row #f8f1e6 with #2a1d16 ink; composer model button hover #efe2c4;
  Working ticket opacity 1, blank paper #abb1b4 → #e5e4da (4 sampled points); check.js 0 invalid (local 178 rules, full 130);
  OS light mode identical. The bill's hover is the app's white 8%, not affected.
- Seen, not changed: quiet rows (most read tickets, the Working one too) now also get `text-sidebar-muted-foreground/75`:
  titles 5.05:1 and Working 4.75:1 (were about 13:1). Above the 4.5 floor. Roger (2026-12-08): keep it, the grey ink
  is the app's read signal.
- Deployed: this Mac (`t3_theme_set`, localcheck ok) and the Mac mini (pair copied, sha equal to the build, backups
  `*.bak-2026-12-08`; its app is still 0.1.14-nightly.20261127, where the fix changes nothing visible).
- Sizes: full 50,272, lite 14,727, local 84,834.

## Recent searches and the update watch (2026-12-08)
- New control (app 0.1.15+, Roger noticed on 0.1.16-nightly.20261208.5905): Recent searches, a clock `menu-trigger`
  inside the search field, shown once there is a search history. The closed search tile (28 px) let it hang out at
  x 24-44 over the tile's edge. Now (`extras.css`, full and local): the closed tile hides it; the open field shows it
  at its right end like the app, cream ink, square, glazed #24466a on hover and while its menu is up (13.6:1 and
  8.85:1). Its menu moves the focus out of the field, so an open menu (`> [data-popup-open]`) also keeps the field
  open; Escape returns the focus to the field. Checked in the built-in browser (history set in localStorage, then
  removed): closed hidden, open at x 159, menu anchored under it, check.js 0 invalid (local 178 rules, full 130).
  Sizes: full 50,440, lite 14,727, local 85,021. Deployed this Mac (localcheck ok) and Mac mini (sha equal, backups
  `*.bak-2026-12-08b`; its app 0.1.14-nightly.20261127 has no Recent searches yet).
- Update watch: `tools/appwatch.py` (gate, state in `.git/appwatch.json`, source clone in
  `~/.cache/dave-the-viber/t3code`) + scheduled Haiku task + `tools/update-fix-brief.md` for the Opus thread.
  Back-test on 5 nightly steps: both known breaks flagged, 0.1.15.5887 -> 0.1.16.5901 clean, two small nightlies
  flagged for real new controls (Markdown find bar; thread groups, Add provider). Known limit: structural-only changes.
- 2026-12-08, app 0.1.16-nightly.20261208.5905 checked, nothing to fix: 0 missing hooks; full injected, check.js 0
  invalid (130 rules), accentscan 0 low, sweep over draft, picker, thread, shelves, palette, settings, Labs (289/408,
  the unmatched rules are states not shown). Add provider (+ under the provider rail, only when the server lets
  this client manage providers; absent in the built-in browser, so checked with the app's markup): square, cream ink
  on #121b2e, under the ALLERGENS ribbon, which now ends above it. Thread groups (Labs, off by default, per machine;
  `sidebar-row-outline` rows and group headings with `data-sidebar-row`) not shown here, so unstyled and unverified.

## Thread groups: one table's order on one slip (2026-12-08)
- App 0.1.16-nightly.5905 adds Labs → Thread groups (per machine, off by default). A group is a heading `li`
  (`button[data-sidebar-row="group:<shelf>:<id>"]`, no stable hook) plus one-line member rows
  (`[data-testid=sidebar-row-outline]`, status icon only, in `.ml-auto`), inside whichever shelf its members are in.
  The installed theme left them as plain rows on the wall (grey ink, cut titles).
- Fix (`extras.css`, full and local; core adds the rows to the paper token scope): the group is one paper slip.
  Heading = slip top (name in condensed caps, dashed rule), members = lines with pencilled tree lines, the last tears
  off. It hangs from its shelf's hanger (`--sk-hang`): twine + peg (active), kraft + red peg (pinned), pass rail +
  clip with the bracket under whatever ends the shelf (working), rod (settled), peg only (snoozed). Status icons print
  the tickets' sprites by icon (saucepan, dish, fishbone…; connection, wake clock and Woke keep the app's), the status
  stays beside the hover keys, approval/input/request lines get the bubble. The model name shows (app: only when members
  differ) except beside a wake time or Woke key, where the provider mark shows. Claude's mark on all paper rows is
  #9c4728 (was #d97757, 2.8:1; now ≥ 3.26:1 on every paper).
- Council (Roger's request, 3 rounds): Fable Low 7 → 8 → 8.5 (ship); Sol High 7 → 8 → 8 (last finding, the mark
  contrast, fixed after round 3). Every finding fixed except the two below.
- Checks: check.js 0 invalid (full 147, local 195 rules), accentscan 0 low (also with a line hovered), dark = light
  0 px, local = full 0 px on the group. Lite validator ok. Sizes: full 58,089, lite 14,727, local 92,490.
- How it was tested: the browser client cannot change server settings or threads, so `threadGroupsEnabled` was set in
  `~/.t3/userdata/settings.json` (backup `.bak-2026-12-08-groups`) and a Haiku child grouped 3 threads with
  `t3_thread_group` (that tool only appears in sessions started after the setting is on). The real group was in
  Working; other shelves and statuses were DOM clones. Afterwards the threads were ungrouped and the setting removed.
- Known limits: a real pinned group and keyboard focus on group keys were not exercised live; a collapsed heading
  only has the app's dot for attention; the `ponytail:` notes in the status rules (circle-alert colours, wake/Woke test).

## App 0.1.16-nightly.5927: group tree lines and the order slip hover (2026-12-08)
- Update watch: 5905 → 5927 (19 commits), `border-thread-group` missing, 6 new diff-count `aria-label`s.
- Bug 1 (from the update): group member lines lost their pencilled tree. The app now draws rail and branch inside one
  `span[aria-hidden]` (`text-thread-group opacity-55`, or `text-sidebar-foreground opacity-20`) with `bg-current` /
  `border-current` children and a rounded elbow; the theme set `border-color` on the old two spans. Lines showed pale
  teal at 55% (about 1.3:1 on the paper), rounded. Fix (`extras.css`): ink the span (`color` --sk-rule, akane
  --sk-pass for `.text-thread-group`), `opacity: 1`, square children; the old rules are gone. Same geometry as before.
  The app also moved `content-visibility` from an outline row's `li` to its surface: the bubble (`li::before`) is not
  affected.
- Bug 2 (since 0.1.15, found by accentscan on a thread): "Show full message" in your order slip hovered #3a2a26 under
  #2a1d16-like ink (1.3:1). Fix: the slip declares `--accent: #efe2c4; --contrast-accent: var(--accent)` like the
  other paper scopes.
- Not changed: diff counts (`role=group` + `aria-hidden` spans, inked by tokens); outline rows' new
  `content-visibility` on the surface; jump hint slot grid; question options' `⌥1` badges (simulated, they fit).
- Checks (built-in browser 1280x800; group = DOM clone with the app's 5927 markup): before teal 0.55 / radius 4 px,
  after #c2412b (active) and #b9a47a (other) at opacity 1, radius 0; hover pair before/after screenshots; check.js
  0 invalid (full 147 rules, local 195); accentscan 0 low (draft, thread, settings); sweep: unmatched rules are
  states not shown. Lite validator ok; full validator only fails the old 50,000 gallery cap.
- Seen, not changed (same with the installed theme, so not from this update): OS light vs dark differ on the
  question composer (app `dark:after:inset-shadow` / `shadow-composer`), the timeline's info icon and the
  sidebar/main edge line, and `body` ink (#f5f5f5 vs oklab 0.93). Open: one-look fix needs its own pass.
- Deployed: this Mac (`t3_theme_set`, localcheck ok, files equal the build) and the Mac mini (sha equal; backups
  `*.bak-2026-12-08d`). The Mac mini's `*.bak-2026-12-08c` (the 42be6b5 build) was overwritten by mistake and
  rebuilt from git (`git show 42be6b5:out2/local/…`, hash pattern matches the other backups); the brief now says
  `cp -n` and an unused suffix.
- Sizes: full 58,119, lite 14,727, local 92,520.

## App 0.1.16-nightly.5941: code block scrollbar (2026-12-09)
- Update watch: 5927 → 5941 (44 commits), no missing hooks, no new controls; one token signal: `.chat-markdown pre`
  paints its scrollbar with `--app-scrollbar-thumb` (light #d9d9d9, dark white 36%) instead of
  `--contrast-border` 78%.
- Bug: in OS light mode the theme's `invert(1) hue-rotate(180deg)` on the code block `pre` turned the new #d9d9d9
  thumb into about #262626 on the #11131a tray (about 1.3:1); dark showed a grey thumb. Not a chopstick in either mode.
  (Before the update: #34405a at 78%, about 1.6:1 in dark.)
- Fix (`extras.css`): the code block `pre` sets `--app-scrollbar-thumb: var(--sk-chop)` and hover #c8924f; the
  light-mode rule sets the filter's preimages #ac763c / #96601d. Screenshot-sampled on the tray: thumb #a87d4a dark /
  #a67b48 light (5.0 / 4.9:1), hover #c0945a / #bd925b (6.7 / 6.6:1).
- Seen, not changed: group menu has a new "Pin group" item (generic menu styling); terminal scrollbar uses the same
  token since before this update (white/grey by mode, not themed).
- Checks: check.js 0 invalid (full 147 rules) on a thread with 4 code blocks, all `scrollbar-color` chopstick;
  accentscan 0 low (42); sweep (thread, settings, draft): unmatched rules are states not shown. Lite validator ok;
  full validator only fails the old 50,000 gallery cap. Overlay scrollbars do not show in screenshots: colours were
  read from probe spans inside the filtered `pre`.
- Deployed: this Mac (`t3_theme_set`, localcheck ok, files equal the build) and the Mac mini (sha equal; backups
  `*.bak-2026-12-09`).
- Sizes: full 58,256, lite 14,727, local 92,657.
- 2026-12-09, app 0.1.16-nightly.5954 (36 commits, no missing hooks, no tokens): nothing to fix. New Labs switch
  "Thread pop-out windows" (Electron only, off by default) is the same `SettingsRow` + `Switch` as the other Labs
  rows, all themed in the browser. Pop-out windows copy the page's styles, root attributes (so
  `--theme-background-image`) and the theme sheet; their chat is the side-chat `[data-side-chat-pane]` tree.
  Desktop check (Luna relay, switch turned on and back off): the Labs row is themed like its neighbours; the
  row menu's "Pop out into window" uses the themed menu; the pop-out shows the night seigaiha wall, the order-pad
  composer, the counter and themed markdown. Only flaw: one stool shows clipped at the left edge behind the composer
  (cosmetic, not fixed). Relay trap: a second input action in one `cua_repl` call stalled with `input_required`;
  one action per call works. Checks with the installed local edition: check.js 0 invalid (195),
  all rows 3-line rule and contrast ok; accentscan 0 low (14); sweep (draft, thread, picker, palette, settled,
  settings, Labs): unmatched rules are states not shown; light vs dark screenshot differs only in a 1 px sidebar edge
  column, max 6/255 (gradient dither).

## Group lines: open line, hover and the bubble's tail (2026-12-09)
- Bug (Roger's screenshot, app 0.1.16-nightly.5954): the open group line was the night's navy (#24456a, the app's
  `bg-sidebar-row-active` = `--contrast-sidebar-row-active` = accent) with dark ink on it (about 1.5:1). Hover was
  #fff9ec on #fbf3e2 paper (invisible) and hid the pencilled tree line. Not from the update: the group tests used
  clones that were never the open thread. Selection (`bg-sidebar-row-selected`, muted) and the `light:ring` would
  have leaked the same way.
- Fix (`extras.css`): the group scope re-inks the app's row tokens (`--contrast-sidebar-row-hover` and `-selected`
  #efe2c4, `-active` transparent); the theme's own `:hover` rule is gone. The open line keeps its paper and takes the
  open ticket's akane frame (2 px akane, 2 px paper, 1 px akane 45%). Member lines drop the app's box-shadow (light
  ring); the tree span sits above the line (z 1).
- Bubble (Roger: it should show more clearly which thread it belongs to): on a 36 px line, the tail from the bubble's
  bottom-left pointed at the seam with the next line, 12 px from the paper. Group lines now use `bubble_l` (new
  sprite, same palette and body, tail at the left middle), 42x28, `top: anchor(center) - 15px`: the tip touches the
  slip's edge at the line's middle. Tickets keep the old bubble.
- Checks (built-in browser 1280x800, full injected; real group with 3 lines, one input line real, one simulated):
  active bg transparent + frame, hover #efe2c4 with the tree line, selected #efe2c4 with no ring; check.js 0 invalid
  (147); accentscan 0 low (12); dark = light on the group and bubbles (only the known x 255 edge line and the main
  pane differ); local = full 0 px on the group and bubbles. Lite validator ok; full validator only fails the old
  50,000 gallery cap.
- Sizes: full 58,964, lite 14,727, local 93,283.
- Deployed: this Mac (`t3_theme_set`, localcheck ok, files equal the build) and the Mac mini (sha equal; backups
  `*.bak-2026-12-09b` on both).

## Settled groups on the spike (2026-12-09)
- Bug (Roger's screenshot): a group in Settled kept the live slip's new paper (#fbf3e2), started 16 px right of the
  settled slips and the rod ran down its left side instead of through it. It read as a live order on the spike shelf.
- Fix (`extras.css`, full and local): a settled group (heading `li` and member `[data-thread-item]`) takes the old
  paper #d9c9a3 (hover/selection #efe4c8, like the slips), starts at the slips' edge (li `padding-left: 4px`, the
  heading button and member rows keep their x with `margin-left: 16px`), so the paper hides the rod; the heading's
  `::after` (the peg's pseudo, unused in Settled) paints the rod in front down to an 8x6 hole at y 17. Its tree rule
  is darker (#8f7a4e, 2.5:1, decorative) and the torn edges start at x 4. No tilt: the heading and members are
  separate rows, and attention rows must not get a transform.
- Checks (built-in browser 1280x800, real settled group, full injected): heading/member x 28 (was 28/44 before the
  specificity fix), expanded, collapsed and hover screenshots; check.js 0 invalid (149 rules); accentscan 0 low (16);
  dark = light 0 px and local = full 0 px on the group and the slips below. Lite validator ok; full validator only
  fails the old 50,000 gallery cap.
- Sizes: full 59,712, lite 14,727, local 94,031.
- Deployed 2026-12-10 with the 5980 fix below (same build).

## App 0.1.16-nightly.5980: the active group's akane (2026-12-10)
- Update watch: 5954 → 5980 (63 commits), no missing hooks, no tokens; 19 control lines, mostly the new subagents
  panel (`ThreadSubagentsPanel`, `SideThreadPane` in the right panel) and MCP sign-in prompts.
- Bug (from the update, commit be3879c8fc "thread group names match thread title colors"): the app removed
  `--thread-group` and `.text-thread-group`. The active group's heading and its pencilled tree line lost their akane
  (both showed the plain ink / #b9a47a rule). Fix (`extras.css`): the heading is akane unless it carries
  `text-sidebar-foreground/75` (the app's class for the other groups); the tree span is akane when `.opacity-40`
  (active group; others `.opacity-20`). Class-based: re-check after app updates.
- Bug (older, found in the light/dark diff): the "No project" mark on a group line (`svg.text-gray-600
  dark:text-gray-400`) was gray-400 in OS dark, about 2:1 on the paper, and differed from light. Fix: it inherits the
  line's ink. Ticket cards already inked it.
- Not changed: subagents panel and side thread pane sit on the night seigaiha wall with the beam tab bar, order slip and
  order-pad composer; row hover (`bg-accent/60`) and the row tooltip are themed; Advanced settings rows are now square
  (app change, fits). Panel text contrast ok (scan.js: 0 low in the panel).
- Checks (built-in browser 1280x800): before/after screenshots of the group (akane heading + tree back, #c2412b, others
  #b9a47a, as on 5927); check.js 0 invalid (full 149, local 197); accentscan 0 low (38–40) on the subagents panel and
  side pane; scan.js 0 low in the panel; light = dark on the panel (0 px) and the groups (max 2/255 dither); local =
  full on the groups (the facade header differs by design); sweep (subagents, side pane, settings Advanced, draft,
  settled, palette, picker): unmatched rules are states not shown. Lite validator ok; full validator only fails the
  old 50,000 gallery cap.
- Deployed: this Mac (`t3_theme_set`, localcheck ok, files equal the build; live colours read back) and the Mac mini
  (sha equal; backups `*.bak-2026-12-10` on both). This deploy also carries "Settled groups on the spike".
- Sizes: full 59,762, lite 14,727, local 94,081.

## App 0.1.16-nightly.6004: the open slip's right edge (2026-12-10)
- Bug (Roger's screenshot): the open slip (translate 20 px) lost its right frame at the sidebar's edge. Cause: app
  commit c3c0c17bf4 (#51915, first in 5980, missed by that check) put `overflow-x: clip` on
  `[data-slot="sidebar-content"]` so 44 px touch hit areas cannot scroll the list sideways.
- Fix (`core.css`): `@media (pointer: fine)` + expanded sidebar → `overflow-x: visible` on sidebar-content. The hit
  areas exist only with a coarse pointer (Button `pointer-coarse:after:min-w-11`), so the app's touch fix stays.
  Cost kept: with a coarse primary pointer the open slip's right frame stays cut.
- Ponytail limit: if the app ever sets a non-visible `overflow-y` on sidebar-content, `overflow-x: visible` computes
  to `auto` and the list can scroll sideways; `check.js` `sidewaysScroll` shows it.
- Fable Medium pass (Roger approved, pre-deploy): "ship it". It corrected the hit-area mechanism in the comment and
  asked for `openSlipClipped: null` when no open slip is in view and the `sidewaysScroll` check; verdict unchanged. `overflow-clip-margin` was
  tried live and does nothing: Chromium ignores it unless both axes clip.
- Judge: `fx/check.js` now returns `openSlipClipped` (null if no open slip in view; hit test at the open slip's right frame; hit testing honours
  clipping). Verified true with the app clip forced back, false with the fix.
- Checks (built-in browser 1280x800, full and local): openSlipClipped false, no sideways scroll (scrollWidth =
  clientWidth 267), check.js 0 invalid (full 150, local 198), pixel row across the edge shows the akane frame.
- Sizes: full 59,855, lite 14,820, local 94,174.
- Deployed from a clean build of the commit (the working tree then held another thread's 6004 usage-meter edit in
  `extras.css`, not deployed): this Mac (`t3_theme_set`, localcheck ok; live without injection: sidebar-content
  `overflow-x: visible`, openSlipClipped false, no sideways scroll) and the Mac mini (sha equal). Backups
  `*.bak-2026-12-10b` on both. Not checked live on the Mac mini's own app.

## App 0.1.16-nightly.6004: Usage meters in "used" mode (2026-12-10)
- Update watch: 5980 → 6004 (72 commits), 0 missing hooks, no tokens. Controls: Search projects moved into the new
  `SidebarProjectScopeMenu` (now a virtualized list, same markup: themed, checked live); Settings → Display → Show
  usage consumed (new client setting); an info button on Usage provider headings with an external usage note (not
  shown on this account). Also seen: threads fade instead of sliding when they enter or leave Working
  (`data-sidebar-section`, no theme hook); header icon buttons widen only for touch.
- Bug: with Show usage consumed, meter labels read "% used". A window with no even pace (no duration or no reset
  time) then has no "left" in its label, and the Usage gauge rules (`button[aria-label*="left"]`) missed it: plain
  app bar (transparent, opacity 0.35, no segments). Windows with a pace still matched through "% of the window left".
  Fix (`extras.css`): `button:is([aria-label*="left"], [aria-label*="used"])`. The fill is now an inner
  `.opacity-35` inside an `overflow-hidden` wrapper; the descendant selector still reaches it.
- Checks (built-in browser 1280x800): setting toggled on in this browser, then back off; meter relabelled "% used"
  without pace: installed theme bg transparent / opacity 0.35 / no mask → after fix #1d2536 / 0.9 / segments; the 4
  real meters themed in both modes; light = dark on the meters and header (0 px); check.js 0 invalid (full 150,
  local 198), openSlipClipped false; accentscan 0 low; sweep (usage, projects menu, draft, thread, palette, settings):
  unmatched rules are states not shown. Scratch build of HEAD + the fix equals `out2/`. Lite validator ok; full only
  fails the old 50,000 gallery cap.
- Deployed: this Mac (`t3_theme_set`, localcheck ok) and the Mac mini (sha equal to the build). The open slip deploy
  above ran at the same time and rebuilt HEAD after 7306611, so it carried this fix too: both machines hold the same
  build (json sha256 e7111ac4…). Mac mini backup `*.bak-2026-12-10b` is the 5980 deploy.
- Sizes: full 59,879, lite 14,820, local 94,198.

## App 0.1.16-nightly.6017: the issue badge on the counter (2026-12-10)
- Update watch: 6004 → 6017 (61 commits), 0 missing hooks, no tokens. Control: the sidebar's linked-issue badge moved
  into a shared `ThreadLinkedIssueBadgeControl` (same markup in the row: no theme change) and now also shows in the
  composer's context strip (`BranchToolbarBranchSelector`, beside the PR badge) when a draft or new thread has linked
  issues. In a thread with messages the branch sits in the details panel (`displayMode "panel"`), with no issue badge.
- Bug: on the strip the badge text takes the app's state palette (`span.contents` + emerald / violet / zinc / red
  tones); the strip inked only `button` and `svg`, so the text read 2.18 / 1.84 / 1.28 / 1.59:1 on the wood. The PR
  badge on the strip has the same structure and had the same gap.
- Fix (`extras.css`): `button span` added to the strip's ink rule. All tones 5.27:1 (= the branch label); the state
  reads from the icon's shape (dot / slash / check). No account thread has linked issues: tested with simulated
  badges built from the 6017 classes inside the real strip.
- Checks (built-in browser 1280x800, local edition): check.js 0 invalid (198 rules), rows ok, openSlipClipped null;
  accentscan 0 low (draft, thread, settings); sweep (draft, thread, palette, settings): unmatched rules are states not
  shown. Light vs dark: 2,723 px before and after the fix, all pre-existing (the `sidebar-rail` 1 px line, ±3 levels,
  and a sidebar zone). Before/after crop of the strip checked by eye.
- Deployed c92d9fb under the deploy lock: this Mac (`t3_theme_set`, localcheck ok; live without injection the violet
  span computes rgb(10,15,24)) and the Mac mini (sha equal: json c36194610a23…, webp 7c395da8a406…). Backups
  `*.bak-2026-12-10c` on both. Not checked live on the Mac mini's own app.
- Sizes: full 59,891, lite 14,820, local 94,210. Full still fails only the old 50,000 gallery cap.

## Usage: provider title back on the wallpaper (2026-12-10)
- Roger: the provider name looked awkward. Cause: app 0.1.16-nightly.5992 wrapped the provider `h2` (and the new
  info button) in a `div`, so `[aria-label="Usage"] section > div` painted the title row as a thin card band.
  Fix (`extras.css`): `section > div:not(:first-child)`; the title keeps the dialog `h2` gold pixel type on the wall.
- Checks (built-in browser 1280x800, injected full): both title rows transparent, title #f0cc90, cards unchanged.
- Sizes: full 59,909, lite 14,820, local 94,228. Deployed with 2275477 (next section); both machines checked 2026-12-11: json sha f096321b369f…

## App 0.1.16-nightly.6030: one look for backdrops, segmented toggles and search fields (2026-12-11)
- Update watch: 6017 → 6030 (58 commits), 0 missing hooks, no tokens. The flagged control is a removal: the Labs
  "Linked environments" toggle is gone (linked environments are always on), so Settings → Environments always shows
  its Map/List toggle and "Find a machine" field. Other theme-relevant change: settled group lines (`row-outline`)
  now dim the project icon (`opacity-40 grayscale`), but only when the row layout shows `projectIcon`; Roger's layout
  hides it, so not visible. Known limit: if shown, it stays at the app's 40% (slim settled rows get 0.85).
- Bug (old, found by the light/dark diff on the Environments page): the app paints three surfaces with `dark:`
  variants, so light differed from dark: `.dialog-backdrop` (60% vs 64%, every dialog and the palette, ±5 levels),
  segmented toggles (`[data-slot=toggle][data-variant=segmented]`, pressed: `bg-background` vs `bg-input/72`) and
  input groups (`bg-background` + black line vs `bg-input/32` + white 6% top line). Present since at least 5905.
- Fix (`core.css`, all editions): the three take the app's dark values in both modes.
- Checks (built-in browser 1280x800, local edition): check.js 0 invalid (201 rules); accentscan 0 low (draft,
  thread, palette, Settings Labs and Environments); sweep: unmatched rules are states not shown. Environments page
  light vs dark: 591,832 px before, 199 px ±1 after (the known `sidebar-rail` line). Dark before vs after: 0 px;
  cmp.js HEAD vs fix in dark: thread 0, palette 0, Environments 1 (same paint). Light palette: only the backdrop.
- Deployed 2275477 under the deploy lock: this Mac (`t3_theme_set`, localcheck ok) and the Mac mini (sha equal:
  json f096321b369f…, webp 7c395da8a406…). Backups `*.bak-2026-12-11` on both. This deploy also ships the Usage
  title fix (34196e0). Not checked live on the Mac mini's own app.
- Sizes: full 60,385, lite 15,296, local 94,704. Full still fails only the old 50,000 gallery cap.

## App 0.1.16-nightly.6055: drinks menu prices (2026-12-11)
- Update watch: 6030 → 6055 (140 commits), 0 missing hooks, no tokens. Flagged controls: Voice settings moved and
  rebuilt (`VoiceSettingsPanel`, same select/switch/field parts), Tools settings MCP on/off actions, composer speech
  button rework (mic joined with send in `data-composer-joined-actions`), a global voice indicator (only while
  dictating; not seen), `aria-label` on the draft hero trigger, forced-colors-only changes in `switch` and `command`.
  All looked right with the installed theme (draft, thread, Voice, Tools).
- Bug: `CommandShortcut` is now a `KbdGroup` with one `kbd` per key (`⌥⌘N` → three caps). The popup key-cap rule
  (`[data-slot$="popup"] [data-slot="kbd"]`) then painted the drinks menu prices as light caps.
- Fix (`extras.css`): inside the drinks menu the shortcut's `kbd` children drop cap, padding and size and inherit the
  granat pixel price (13px, #a01e55, gap 0). Kept on purpose: the main palette's shortcuts now show as pixel key caps,
  the same caps as its footer (Navigate / Enter / Esc); before 6055 they were plain app text.
- Checks (built-in browser 1280x800, local edition): check.js 0 invalid (201 rules), openSlipClipped false; accentscan
  0 low (drinks, palette, draft, thread, Settings Voice and Tools); sweep: unmatched rules are states not shown (their
  hooks are still in the 6055 source). Drinks menu dark vs light: only the search caret differs; outside the palette
  the known `sidebar-rail` line. Before/after screenshots of the drinks menu checked by eye. Live after deploy without
  injection: price kbd transparent, #a01e55, no shadow.
- Deployed 307a0d8 under the deploy lock: this Mac (`t3_theme_set`, localcheck ok) and the Mac mini (sha equal: json
  8a1593b29727…, webp 7c395da8a406…). Backups `*.bak-2026-12-11b` on both. Not checked live on the Mac mini's own app.
- Sizes: full 60,503, lite 15,296, local 94,822. Full still fails only the old 50,000 gallery cap.

## App 0.1.16-nightly.6068: settled group project marks (2026-12-11)
- Update watch: 6055 → 6068 (84 commits), 0 missing hooks, no tokens. Flagged controls, all fine with the installed
  theme: the group heading's "…" key now sits over the member count (absolute span, shows on hover; the count fades),
  a new pull-request count (glyph + number, `text-secondary-label`) on group headings (simulated: same ink as the
  count), `PageEmptyState` on Settings → Projects / Scheduled tasks / Archive, PR detail approval badge (not seen),
  forced-colors-only menu/select highlights. Dropdown glass now forces an opaque `--popover`: menus unchanged.
- Bug: member lines (`row-outline`) now always show the project mark, and in Settled the app dims it to
  `opacity-40 grayscale` (the known limit of the 6030 section, now triggered): the mark nearly vanished on #d9c9a3.
  The app also dropped the model name from member lines (provider mark moved to the end of line 2, which is now
  always kept): the theme's name/mark swap rules no longer matched anything (sweep).
- Fix (`extras.css`): `[data-sidebar-parent^="group:settled:"] .opacity-40.grayscale` → 0.85, like the settled slips;
  the dead model-name rules removed.
- Checks (built-in browser 1280x800, local edition): check.js 0 invalid (202 rules); accentscan 0 low (draft, group
  menu, palette, thread, Settings General); sweep (draft, group menu, palette, thread, settings, Settled): the only
  rules that changed meaning were the model-name ones; the rest are states not shown. Light vs dark (motion frozen,
  Settled group open): sidebar only the known `sidebar-rail` line, plus ±6 levels on the bill's gradient. Before/after
  crops of the Settled group checked by eye. Live after deploy without injection: new rule present, old gone.
- Deployed 56b4eaa under the deploy lock: this Mac (`t3_theme_set`, localcheck ok) and the Mac mini (sha equal: json
  64f7fd20d059…, webp 7c395da8a406…). Backups `*.bak-2026-12-11c` on both. Not checked live on the Mac mini's own app.
- Sizes: full 60,248, lite 15,296, local 94,567. Full still fails only the old 50,000 gallery cap.

## App 0.1.17-nightly.6158: nothing to fix (2026-12-13)
- Update watch 6068 → 6158 (252 commits), 0 missing hooks, no tokens. Checked live (built-in browser 1280x800, local edition injected): check.js 0 invalid (202 rules); accentscan 0 low (draft, thread, palette, Settings General/Chat/Labs); sweep (draft, thread, palette, find, Settings Tools/General/Chat/Labs/Providers, Settled, drinks menu, a working thread): unmatched rules are states not shown, their hooks unchanged in the 6158 source. New controls all fine with the installed theme: the shared `FindBar` (⌘F "Find in current thread", top right over the bill, which moves down; dark field like the other input groups; dark vs light max 1 level), Settings Chat "Resize image attachments" and Labs "Background compaction" switches, provider "Display name" field, the composer's mic/send capsule split (no theme rule used it), the MCP-failure dot on the footer Settings key (simulated: amber dot with a navy ring on the cream cap). Not seen: project-folder `data-thread-move-over` ring (thread drag onto a folder), PR/file-selection toolbars, toast portals in pop-out windows (same `data-slot`). Other changes are forced-colors only. Known: accentscan takes ~10 s on a long thread (77 ms per probe append); close the find bar before evaluating.

## App 0.1.17-nightly.6235: filled status icons (2026-12-15)
- Update watch: 6158 → 6235 (213 commits), 0 missing hooks, no tokens. The flagged controls were mostly aria-label
  moves. The theme-relevant change was not flagged: `TopStatusIcon` now draws filled SVGs (`FilledGlyphIcon`, a mask
  cuts the glyph) with no `lucide-*` class, except Working (`circle-dashed`) and Waiting (`circle-dot-dashed`). Woke
  moved from `text-warning-foreground` to `text-info-foreground` and is now a plain status span (Dismiss moved into
  the snooze key's menu, whose label reads "Woke from snooze"). New status "Needs you" (`action`, indigo, like Input).
- Bug: Approval lost its bubble and printed the sprite plus the app icon; Woke looked like Working (blue, no alarm
  bubble); Failed and Limited printed two icons; group lines showed the app's icons instead of the sprites.
- Fix (`core.css`, `extras.css`): the stamp hides any `svg`; the colour class picks the sprite; only approval
  (`[d="M12 8v4M12 16h.01"]`) and Woke (`[d="M12 9.5V13l2.25 2"]`) are told apart by glyph path. Woke keeps its
  amber stamp, tint, alarm bubble and amber snooze key. The dead Woke-button rules are removed. New Ctrl+Tab
  recent-threads list (`command-overlay-popup`, desktop only) gets the palette's menu card, and Request/Input inks
  readable on it (they were 1.4–1.6:1).
- Checks (built-in browser 1280x800, local edition; states simulated by swapping status markup): before/after
  screenshots of tickets and group lines; check.js 0 invalid on lite/full/local; light vs dark: only the known
  `sidebar-rail` line; accentscan 0 low (draft, palette); sweep (draft, thread, palette, group menu, Settings
  General/Labs/Archive/Projects): unmatched rules are states not shown. Simulated switcher statuses ≥ 4.9:1.
  Not seen: the real switcher (desktop only), project icon picker (group menu items were disabled here), Labs
  "Group color background" (off; it paints the outline row's `::before`, which attention group lines use for
  their bubble). Snooze key with label "Woke from snooze" checked: amber, alarm sprite.
- Deployed 5c04ceb under the deploy lock: this Mac (`t3_theme_set`, localcheck ok, live without injection: new rules
  present) and the Mac mini (sha equal: json 404763ce0e3f…, webp 7c395da8a406…). Backups `*.bak-2026-12-15` on both.
  Not checked live on the Mac mini's own app.
- Sizes: full 60,113, lite 15,094, local 94,449. Full still fails only the old 50,000 gallery cap.

## App 0.1.17-nightly.6316: nothing to fix (2026-12-16)
- Update watch 6235 → 6316 (274 commits), 0 missing hooks, no tokens. Checked live (built-in browser 1280x800, local edition injected): check.js 0 invalid (203 rules); accentscan 0 low (draft, palette, Settings Providers/Tools); sweep (draft, thread, expanded Automation message, palette, Settings General/Appearance/Chat/Voice/Providers/Tools/Projects/Labs/Archive, Settled): unmatched rules are states not shown, and every hook they use has the same count in the 6235 and 6316 source. Flagged controls: toast markup and Usage `aria-describedby` → `aria-label` are accessibility-only; message attachment Preview/Download keys moved, not new; folded message bodies get an `overflow-hidden rounded-b-2xl` wrapper (no visible change on the slip); question text gets a wrapper `div` and the options a `role="group"` (theme rules there are descendant selectors); the composer editor sits in a `display: contents` wrapper and the dictation-level overlay is gone (no theme rule used it); new Providers switch "Automatically update provider CLIs" gets the theme's switch. Not seen: Appearance "minimap system audio" switch (desktop only), Tools "Revoke approval" keys (no approvals here), provider "Model ID" field. Light vs dark (motion frozen, thread): 5 pixels > 6 levels (max 7) on the bill's gradient edge. Question UI not re-run live: its only change is the wrapper above.
- The built-in browser lost its session after the update (`/pair`, `authenticated: false`). Fix: `t3 pair --ttl 10m --label 'theme check browser'`, then paste the token on the pair page (the `#token=` link alone did not pair).

## Hidden Desktop update check (2026-12-16)
- Hourly watcher and review launches use Codex Astra Low. On a new version, even a clean source diff needs
  the hidden Desktop check before marking. See AGENTS.md, Testing step 9. Keep the web sweep for populated states.
- Nightly 6316: the installed theme failed the tank check. T3 change 1d0167c631 wrapped SidebarUtilityMenu
  in a drag region. The koi still moves, but the menu no longer matches the footer's direct-child selectors.
  A temporary control with the menu matched and its wrapper static passed idle, hover, audio and focus checks.
  The probe runs the installed JS under matching Electron with an isolated home and in-memory key storage.
  It does not test real audio capture or permission prompts. Inspect the screenshots for placement.

## Aquarium restored (2026-12-16)
- Match the footer menu by sidebar-menu and leave the drag wrapper static so the footer positions the
  bubbles and kelp. Same selector for reduced motion. T3 5359 also exposes sidebar-menu.
- Hidden 6316 candidate passed idle, hover, audio and focus. Five distinct idle frames, one with reduced
  motion forced. Full 60,329, lite 15,094, local 94,665. Only the obsolete gallery cap rejects full.

## Desktop probe on 0.1.18-nightly.6465 (2026-12-20)
- T3 removed the audio-reactive minimap (#57787). The Appearance probe now targets Shared panel width. Installed theme passed the switch hit test, atlas, five idle and five hover frames and focus (1,095 samples, zero activations). No setting was changed.

## Menu states on 0.1.18-nightly.6574 (2026-12-21)
- The Mac/web context menu creates a separate `[data-context-menu]` at each level. Base UI portals
  `menu-sub-content` outside `menu-popup`. Each needs the card colours and frame. On an app update, check
  both paths with a child open, then move the keyboard cursor while keeping the pointer still. The parent
  stays lit, only the current child gets a frame, and the checked choice keeps its own mark.
- T3 uses the dark accentSurface on night backgrounds. Raise its ink towards white as contrast increases.
  Paper controls share a light accent and dark ink in core.css. Lite keeps the sidebar design. In Full and
  Local the palette follows `data-active` even when Base UI highlights another row. Use fx/accentscan.js
  with both menus open to check the highlight ink, including rows the pointer has yet to reach.
- In an isolated Desktop profile with the shipped components and sample actions at contrast 165, the two
  highlighted submenu labels went from 1.05:1 and 1.68:1 to 14.92:1 in both editions. Lite reached
  11.25:1 and 7.08:1. The ten light/dark popup comparisons and both Full/Local menu comparisons matched.
  Checked three levels at 720 × 580 with reduced motion. The app can open the third over the first at the
  right edge. The active child stays inside the window.
- Local candidate only. Full 63,181 characters, Lite 15,199, Local 97,516. The existing atlas is unchanged.
  The gallery validator still applies its obsolete 50,000-character limit to Full.

- 2026-12-22 · Nightly 6316 → 6600. No regression found in tested states. Installed desktop passed the shared panel width, aquarium and focus checks (11 captures reviewed). Live draft, thread, palette, Projects, Models, attachments, settings, PRs and Settled sampled. CSS 215/215 rules, 0 invalid blocks. PR panel icon 4.19:1. Roger accepted partial coverage (426/584 sweep selectors matched, 3 unparsable). Only Settled was available. Conditional controls including pasted secrets, environment filtering and T3 Connect join requests remain visually unverified. Recheck when available. No theme changes or deployment.
- 2026-12-22 · Nightly 6600 → 6614. Existing input padding and tooltip markup changed. Installed pair matches local. Desktop width, tank and focus passed, 11 captures reviewed. Live draft, palette, models, projects, thread, Settled and settings sampled. Cumulative sweep 429/584, 3 unparsable. No low accents in draft or settings. Conditional clear buttons and tooltip placement unverified. No regression observed or deploy needed.
