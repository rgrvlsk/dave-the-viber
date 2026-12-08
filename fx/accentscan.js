// After an app update: hover and highlight paint vs ink. Every element with a bg-accent utility (any variant):
// the colour its --contrast-accent resolves to and the contrast of the element's own text on it. Below 4.5:1
// is the dark-brown-on-paper bug (app 0.1.15 computes --contrast-accent once at :root).
(() => {
  const probe = document.createElement('i'); probe.style.display = 'none';
  // Any CSS colour to sRGB via color-mix (computed as color(srgb r g b)); alpha is ignored.
  const lum = c => { probe.style.color = `color-mix(in srgb, ${c}, #000 0%)`; document.body.appendChild(probe);
    const [r, g, b] = getComputedStyle(probe).color.match(/[\d.]+/g).map(Number); probe.remove();
    const f = v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (x, y) => { const [a, b] = [lum(x), lum(y)].sort((p, q) => q - p); return (a + 0.05) / (b + 0.05); };
  const out = [];
  for (const el of document.querySelectorAll('[class*="bg-accent"]')) {
    if (!el.getClientRects().length) continue;
    el.appendChild(probe); probe.style.color = ''; probe.style.background = 'var(--contrast-accent)';
    const a = getComputedStyle(probe).backgroundColor; probe.remove();
    const ink = getComputedStyle(el).color, r = ratio(a, ink);
    out.push({ r: +r.toFixed(2), a, ink, what: (el.getAttribute('aria-label') || el.textContent || el.dataset.slot || '').trim().slice(0, 40) });
  }
  return { n: out.length, low: out.filter(o => o.r < 4.5) };
})()
