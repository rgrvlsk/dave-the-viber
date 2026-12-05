// Rule sweep after an app update: which theme rules still match something. Eval once per page load, then call
// __swRun(label) in each app state you open (palette, pickers, thread, settings, shelves…) and __swReport() at the
// end. Matches accumulate in localStorage across reloads. State pseudo-classes and pseudo-elements are stripped first.
// The report lists unmatched rules whose parent rule matched: the place where an app DOM change breaks a rule
// (2026-12-05: the drinks menu grid and the bill's section wrapper both showed up this way). Unvisited states also
// land there; judge each one in its state. `localStorage.removeItem("__swM")` starts a fresh sweep.
(() => {
  const sheet = document.adoptedStyleSheets.filter((s) => s.cssRules.length > 100).sort((a, b) => b.cssRules.length - a.cssRules.length)[0];
  const flat = [], own = [], par = [];
  const walk = (rules, parent, p) => {
    for (const r of rules) {
      if (r instanceof CSSStyleRule) {
        const i = flat.length, sel = r.selectorText;
        flat.push(parent ? (sel.includes("&") ? sel.replaceAll("&", `:is(${parent})`) : `:is(${parent}) ${sel}`) : sel);
        own.push(sel); par.push(p);
        if (r.cssRules?.length) walk(r.cssRules, flat[i], i);
      } else if (r.cssRules) walk(r.cssRules, parent, p);
    }
  };
  walk(sheet.cssRules, null, null);
  const strip = (s) => {
    let t = s.replace(/::?(before|after|placeholder|selection|marker|backdrop|file-selector-button|-webkit-[\w-]+)(\([^)]*\))?/g, "")
      .replace(/:(hover|focus-visible|focus-within|focus|active|visited|checked|placeholder-shown|popover-open|open)(?![\w-])/g, "");
    for (let i = 0; i < 3; i++) t = t.replace(/:(not|is|where|has)\(\s*\)/g, "").replace(/([>+~])\s*(?=,|\)|$)/g, "$1 *");
    return t;
  };
  const sw = (window.__sw = { flat, own, par, test: flat.map(strip), matched: new Set(JSON.parse(localStorage.__swM || "[]")), bad: new Set() });
  window.__swRun = (label) => {
    let n = 0;
    sw.test.forEach((t, i) => {
      if (sw.matched.has(i)) return;
      try { if (document.querySelector(t)) { sw.matched.add(i); n++; } } catch { sw.bad.add(i); }
    });
    localStorage.__swM = JSON.stringify([...sw.matched]);
    return `${label}: +${n}, matched ${sw.matched.size}/${flat.length}, unparsable ${sw.bad.size}`;
  };
  window.__swReport = () => flat.map((_, i) => i)
    .filter((i) => !sw.matched.has(i) && !sw.bad.has(i) && par[i] != null && sw.matched.has(par[i]))
    .map((i) => `${i} ${own[i].slice(0, 110)}  ⟵ ${own[par[i]].slice(0, 70)}`).join("\n");
  return __swRun("load");
})();
