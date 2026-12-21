// After an app update, check bg-accent against the ink it will display. Menu items change
// both colours on highlight. The Mac/web context menu writes --accent inline on hover.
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
    const menu = el.matches('[role^="menuitem"]');
    if (menu && el.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
    probe.style.color = menu ? 'var(--contrast-accent-foreground)' : 'inherit';
    probe.style.background = el.closest('[data-context-menu]') ? 'var(--accent)' : 'var(--contrast-accent)';
    el.appendChild(probe);
    const { backgroundColor: a, color: ink } = getComputedStyle(probe);
    probe.remove();
    const r = ratio(a, ink);
    out.push({ r: +r.toFixed(2), a, ink, what: (el.getAttribute('aria-label') || el.textContent || el.dataset.slot || '').trim().slice(0, 40) });
  }
  return { n: out.length, low: out.filter(o => o.r < 4.5) };
})()
