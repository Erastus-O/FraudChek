// Keeps chart text at a true 10px on screen. The hand-drawn charts are SVGs with a
// viewBox that scales with the card width, which scales their text too. For each such
// SVG this sets --fc-u (viewBox units per screen pixel); app.css multiplies 10px by it.
const seen = new WeakSet<SVGSVGElement>();
const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver((entries) => entries.forEach((e) => fit(e.target as SVGSVGElement))) : null;

function fit(svg: SVGSVGElement) {
  const vb = svg.viewBox && svg.viewBox.baseVal;
  const w = svg.getBoundingClientRect().width;
  if (vb && vb.width && w) svg.style.setProperty('--fc-u', String(vb.width / w));
}

function scan() {
  document.querySelectorAll<SVGSVGElement>('main svg[viewBox]').forEach((svg) => {
    if (!svg.querySelector('text')) return;
    svg.classList.add('fc-svg-chart');
    if (!seen.has(svg)) { seen.add(svg); ro?.observe(svg); }
    fit(svg);
  });
}

export function startChartText() {
  if (typeof document === 'undefined') return;
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['viewBox'] });
  scan();
}
