// Body text (the Regular weight) renders at 12px everywhere. Titles (Medium) and metric
// numbers (Bold) keep their sizes. Weight is the one reliable marker of body text here:
// the same classes and design-system tokens carry both body text and labels.
const MARK = 'data-fc-body';
let queued = false;

function apply() {
  queued = false;
  document.querySelectorAll<HTMLElement>('#root *').forEach((el) => {
    if (el.closest('svg, .shell-tools')) return;
    let text = false;
    for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent && n.textContent.trim()) { text = true; break; }
    if (!text) return;
    const light = parseFloat(getComputedStyle(el).fontWeight) < 450;
    if (light && !el.hasAttribute(MARK)) {
      el.setAttribute(MARK, '');
      el.style.setProperty('font-size', '12px', 'important');
      el.style.setProperty('line-height', '16px', 'important');
    } else if (!light && el.hasAttribute(MARK)) {
      el.removeAttribute(MARK);
      el.style.removeProperty('font-size');
      el.style.removeProperty('line-height');
    }
  });
}

function queue() { if (!queued) { queued = true; requestAnimationFrame(apply); } }

export function startBodyText() {
  if (typeof document === 'undefined') return;
  new MutationObserver(queue).observe(document.getElementById('root') || document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'aria-pressed', 'aria-selected', 'aria-current', 'data-theme'] });
  queue();
}
