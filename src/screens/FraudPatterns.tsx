// @ts-nocheck
// Generated from the Fraud Chek design canvas (Analytics.dc.html). Logic is kept as designed;
// the markup was converted from the canvas template to JSX.
import React from 'react';
import ReactDOM from 'react-dom';
import { NokGrid } from '../nokgrid';
import { sx } from '../lib/sx';

const css = "body{margin:0}\na{color:var(--color-text-primary);text-decoration-color:var(--color-primary);text-underline-offset:3px;transition:text-decoration-color var(--duration-fast) var(--ease-standard)}a:hover{text-decoration-thickness:2px}\nbutton:focus-visible,a:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.t{border-collapse:separate;border-spacing:0;overflow:clip;width:100%;min-width:760px}\n.t th,.t td{text-align:left;vertical-align:top;padding:var(--space-sm) var(--space-md);border-bottom:var(--fc-hairline) solid var(--color-border-subtle);font-size: var(--text-small);line-height: var(--leading-small)}\n.t thead th{background:var(--color-surface-secondary);color:var(--color-text-secondary)}\n.t tbody tr:last-child th,.t tbody tr:last-child td{border-bottom:0}\n.lgd{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:var(--space-xs);min-height:36px;padding:0 var(--space-sm);border-radius:var(--radius-full);font-size:var(--text-small);color:var(--color-text-primary);cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard)}\n.lgd:hover{background:var(--color-surface-secondary)}\n.lgd[aria-pressed=\"true\"]{background:var(--color-muted);font-weight:600}\n.lgd:focus-visible,.bub:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.bub{cursor:pointer;transition:opacity var(--duration-fast) var(--ease-standard)}\n.tip{position:absolute;z-index:5;pointer-events:none;transform:translate(-50%,calc(-100% - var(--space-sm)));padding:var(--space-xs) var(--space-sm);border-radius:var(--radius-sm);background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border);box-shadow:var(--shadow-md);font-size:var(--text-small);line-height:var(--leading-small);width:max-content;max-width:200px;white-space:normal;color:var(--color-text-primary)}\n[data-theme]{--fc-s1:var(--color-info);--fc-s2:var(--color-success);--fc-s3:var(--color-warning)}\n[data-theme=\"dark\"]{--fc-s3:color-mix(in oklab,var(--color-warning) 88%,black)}\n.pat{all:unset;box-sizing:border-box;display:flex;gap:var(--space-sm);align-items:flex-start;width:100%;padding:var(--space-md);border-radius:var(--radius-md);background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);cursor:pointer;transition:transform var(--duration-fast) var(--ease-standard),box-shadow var(--duration-fast) var(--ease-standard)}\n.pat:hover{transform:translateY(-2px);box-shadow:var(--shadow-md)}\n.pat:active{transform:scale(0.98)}\n.pat:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.pnl{background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);border-radius:var(--radius-md);box-shadow:var(--shadow-sm)}\n@media (max-width: 1100px){.pgrid{grid-template-columns:minmax(0,1fr) !important}}\n.card{background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);border-radius:var(--radius-md);padding:var(--space-lg);display:flex;flex-direction:column;gap:var(--space-md);min-width:0;box-sizing:border-box}\n.card-h{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:var(--space-sm) var(--space-md)}\n.card-t{margin:0;font-size:var(--text-body);line-height:var(--leading-body);font-weight:600;color:var(--color-text-primary)}\n.card-s{margin:var(--space-xs) 0 0;font-size:var(--text-small);line-height:var(--leading-small);color:var(--color-text-secondary)}\n.card-f{margin:0;padding-top:var(--space-sm);border-top:var(--fc-hairline) solid var(--color-border-subtle);font-size:var(--text-small);line-height:var(--leading-small);color:var(--color-text-secondary)}\n.seg{display:inline-flex;gap:2px;padding:3px;border-radius:var(--radius-full);background:var(--color-surface-secondary);border:var(--fc-hairline) solid var(--color-border-subtle)}\n.seg button{all:unset;box-sizing:border-box;min-height:36px;padding:0 var(--space-md);border-radius:var(--radius-full);font-size:var(--text-small);color:var(--color-text-secondary);cursor:pointer;display:inline-flex;align-items:center;transition:background-color var(--duration-fast) var(--ease-standard),color var(--duration-fast) var(--ease-standard)}\n.seg button:hover{color:var(--color-text-primary)}\n.seg button[aria-pressed=\"true\"]{background:var(--fc-panel);color:var(--color-text-primary);font-weight:600;box-shadow:var(--shadow-sm)}\n.seg button:focus-visible,.fsel select:focus-visible,.chip button:focus-visible,.rbtn:focus-visible,.tb:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.fbar{display:flex;flex-wrap:wrap;align-items:flex-end;gap:var(--space-md);padding:var(--space-md);background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);border-radius:var(--radius-md)}\n.fld{display:flex;flex-direction:column;gap:var(--space-xs)}\n.fld>span{font-size:var(--text-small);color:var(--color-text-secondary)}\n.fsel{position:relative;display:inline-flex}\n.fsel select{appearance:none;-webkit-appearance:none;box-sizing:border-box;min-height:36px;min-width:180px;padding:0 40px 0 var(--space-md);border-radius:var(--radius-full);border:var(--fc-hairline) solid var(--color-border);background:var(--fc-panel);color:var(--color-text-primary);font:inherit;font-size:var(--text-small);cursor:pointer}\n.fsel select[data-on=\"true\"]{border-color:var(--color-primary);box-shadow:inset 0 0 0 1px var(--color-primary)}\n.fsel svg{position:absolute;right:14px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--color-text-secondary)}\n.tb{all:unset;box-sizing:border-box;min-height:36px;padding:0 var(--space-md);border-radius:var(--radius-full);font-size:var(--text-small);font-weight:600;color:var(--color-text-primary);cursor:pointer;text-decoration:underline;text-decoration-color:var(--color-primary);text-underline-offset:3px}\n.tb[disabled]{opacity:.45;cursor:default;text-decoration:none}\n.chips{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-sm)}\n.chip{display:inline-flex;align-items:center;gap:var(--space-xs);min-height:32px;padding:0 var(--space-xs) 0 var(--space-sm);border-radius:var(--radius-full);background:var(--fc-primary-soft);font-size:var(--text-small);color:var(--color-text-primary)}\n.chip button{all:unset;box-sizing:border-box;width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border-radius:var(--radius-full);cursor:pointer}\n.chip button:hover{background:var(--color-surface-secondary)}\n.rt{width:100%;border-collapse:collapse;font-size:var(--text-small);line-height:var(--leading-small)}\n.rt th{font-weight:400;color:var(--color-text-secondary);text-align:right;padding:0 0 var(--space-xs) var(--space-sm);border-bottom:var(--fc-hairline) solid var(--color-border-subtle)}\n.rt th:first-child{text-align:left;padding-left:0}\n.rt td{text-align:right;vertical-align:top;padding:0 0 0 var(--space-sm);border-bottom:var(--fc-hairline) solid var(--color-border-subtle);font-variant-numeric:tabular-nums}\n.rt td:first-child{text-align:left;padding:0}\n.rt tr:last-child td{border-bottom:0}\n.rbtn{all:unset;box-sizing:border-box;width:100%;min-height:36px;padding:var(--space-sm) var(--space-xs);display:flex;align-items:flex-start;gap:var(--space-sm);border-radius:var(--radius-sm);cursor:pointer}\n.rbtn:hover{background:var(--color-surface-secondary)}\n.rbtn[aria-pressed=\"true\"]{background:var(--color-muted);font-weight:600}\n.empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--space-xs);text-align:center;min-height:240px;border:1px dashed var(--color-border);border-radius:var(--radius-md);color:var(--color-text-secondary);font-size:var(--text-small)}\n.pat-cbs{display:flex;flex-wrap:wrap;align-items:center;gap:4px 16px}\n.pat-cb{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}\n.cgrid{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:var(--space-lg);align-items:stretch}\n.cgrid > section{display:flex;flex-direction:column}\n.cgrid > section > *{flex:1 1 auto;display:flex;flex-direction:column;min-height:0}\n.cgrid .nk-frame{flex:1 1 auto}\n.cgrid .nk-frame > .flex-1{display:flex;flex-direction:column}\n.ochart{flex:1 1 auto;min-height:340px;display:flex;flex-direction:column}\n.ochart > *{flex:1 1 auto}\n@media (max-width: 1100px){.cgrid{grid-template-columns:minmax(0,1fr)}}\n.fsel2{min-width:200px}\n.ph-row{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--space-md);position:relative;z-index:30}\n.ph-row > .fp-anchor{flex:none}\n.fbar3{display:flex;align-items:center;flex-wrap:wrap;gap:var(--space-md);position:relative;z-index:30}\n.hc1{width:150px!important;flex:none}.hc2{width:auto!important;flex:1 1 0!important;min-width:200px}.hc3{width:72px!important;flex:none}.hc4{width:112px!important;flex:none}\n.hc5{width:136px!important;flex:none;white-space:nowrap}\n.hc5 *{white-space:nowrap}\n.fbar{align-items:flex-end}";

class FraudPatternsLogic extends React.Component<any, any> {
  // The pattern chart draws at the measured size of its figure so it fills the space beside the pattern cards.
  setFig = (el) => {
    if (this.figRO) { this.figRO.disconnect(); this.figRO = null; }
    if (!el || typeof ResizeObserver === 'undefined') return;
    this.figRO = new ResizeObserver(() => {
      const w = Math.round(Math.max(el.clientWidth, window.innerWidth <= 700 ? 560 : 0)), hh = Math.round(el.clientHeight);
      if (w > 0 && hh > 0 && (w !== this.state.bw || hh !== this.state.bh)) this.setState({ bw: w, bh: hh });
    });
    this.figRO.observe(el);
  };
  componentWillUnmount() { if (this.figRO) this.figRO.disconnect(); }
  constructor(props) { super(props); this.state = { period: 'today', custom: { from: '2026-11-16', to: '2026-12-14' }, rs: [], rk: [], amount: 'all', fpOpen: false, fpMenu: null, fpSec: { reason: true, risk: true }, draft: null, view: 'chart', hover: -1, dhover: -1, phover: null, hidden: {} }; }
  renderVals() {
    const h = React.createElement, st = this.state, set = (o) => this.setState(o);
    // ---------- filter panel (shared by Case review and Fraud patterns) ----------
    const fpPanel = (o) => {
      const NK = NokGrid || {};
      const chev = (up) => h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', style: { flex: 'none', transform: up ? 'rotate(180deg)' : 'none', transition: 'transform var(--duration-fast) var(--ease-standard)' } }, h('path', { d: 'M6 9l6 6 6-6' }));
      const field = (f) => {
        if (f.type === 'menu') {
          const popId = 'fp-' + f.id;
          return h('div', { key: f.id, className: 'fp-fld' },
            h('span', { className: 'fp-lbl', id: popId + '-l' }, f.label),
            h('div', { style: { position: 'relative' } },
              h('button', { type: 'button', className: 'fp-sel' + (f.open ? ' on' : ''), 'aria-expanded': f.open ? 'true' : 'false', 'aria-controls': popId, 'aria-labelledby': popId + '-l ' + popId + '-v', onClick: f.onToggle },
                h('span', { id: popId + '-v', style: { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' } }, f.value), chev(f.open)),
              f.open ? h('div', { id: popId, className: 'fp-pop', role: 'group', 'aria-label': f.label },
                h('div', { className: 'fp-pills' }, f.chips.map((c) => h('button', { key: c.label, type: 'button', className: 'fp-pill' + (c.on ? ' on' : ''), 'aria-pressed': c.on ? 'true' : 'false', onClick: c.pick }, c.label))),
                f.custom && f.custom.on ? h('div', { className: 'fp-custom' },
                  h('div', { className: 'fp-two' },
                    h('label', { className: 'fp-in' }, h('span', null, f.custom.fromLabel), h('input', { type: f.custom.type, value: f.custom.from, min: f.custom.min, max: f.custom.max, placeholder: f.custom.fromPh, onChange: (e) => f.custom.onFrom(e.target.value) })),
                    h('label', { className: 'fp-in' }, h('span', null, f.custom.toLabel), h('input', { type: f.custom.type, value: f.custom.to, min: f.custom.min, max: f.custom.max, placeholder: f.custom.toPh, onChange: (e) => f.custom.onTo(e.target.value) }))),
                  f.custom.error ? h('p', { className: 'fp-err', role: 'alert' }, f.custom.error) : null,
                  h('div', { style: { display: 'flex', justifyContent: 'flex-end' } },
                    NK.Button ? h(NK.Button, { variant: 'primary', size: 'sm', state: f.custom.canApply ? 'default' : 'disabled', onClick: f.custom.apply }, 'Apply') : null)) : null) : null));
        }
        const n = f.options.filter((x) => x.checked && !x.all).length;
        const bodyId = 'fp-' + f.id + '-b';
        return h('div', { key: f.id, className: 'fp-grp' },
          h('button', { type: 'button', className: 'fp-gh', 'aria-expanded': f.open ? 'true' : 'false', 'aria-controls': bodyId, onClick: f.onToggle },
            h('span', null, f.label), n ? h('span', { className: 'fp-n', 'aria-label': n + ' selected' }, n) : null, h('span', { style: { flex: 1 } }), chev(f.open)),
          f.open ? h('div', { id: bodyId, className: 'fp-gb', role: 'group', 'aria-label': f.label },
            f.options.map((x) => h('div', { key: x.label, className: 'fp-opt' },
              NK.Checkbox ? h(NK.Checkbox, { size: 'md', label: x.label, checked: !!x.checked, onChange: x.onChange }) : null))) : null);
      };
      const lockRef = (node) => { if (node) { document.body.style.overflow = 'hidden'; if (!node.__fpFocused) { node.__fpFocused = true; const f = node.querySelector('.fp'); f && f.focus({ preventScroll: true }); } } else { document.body.style.overflow = ''; } };
      const pos = o.pos || { left: 24, top: 24 };
      const panel = h('div', { className: 'fp', tabIndex: -1, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'fp-title', onMouseDown: (e) => e.stopPropagation() },
        h('div', { className: 'fp-head' },
          h('h2', { id: 'fp-title', className: 'fp-title' }, o.title || 'Filter'),
          h('button', { type: 'button', className: 'fp-x', 'aria-label': 'Close filters', onClick: o.onClose },
            h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M6 6l12 12M18 6L6 18' })))),
        h('div', { className: 'fp-body' }, o.fields.map(field)),
        h('div', { className: 'fp-foot' },
          h('button', { type: 'button', className: 'fp-btn2', onClick: o.left.onClick }, o.left.label),
          NK.Button ? h(NK.Button, { variant: 'primary', size: 'sm', state: o.primary.disabled ? 'disabled' : 'default', onClick: o.primary.onClick, style: { flex: 1 } }, o.primary.label) : null));
      const layer = h('div', { className: 'fp-layer', 'data-theme': o.theme, ref: lockRef, onMouseDown: (e) => { if (e.target === e.currentTarget) o.onClose(); }, onKeyDown: (e) => { if (e.key === 'Escape') { e.stopPropagation(); o.onClose(); } } }, panel);
      const RD = ReactDOM;
      return RD && RD.createPortal && typeof document !== 'undefined' ? h(React.Fragment, null, RD.createPortal(layer, document.body)) : layer;
    };
    const barChart = (o) => {
      const W = o.W, H = o.H, ml = 44, mr = 76, mt = 28, mb = o.mb || 30, pw = W - ml - mr, ph = H - mt - mb;
      const n = o.data.length, slot = pw / n, bw = Math.min(24, slot * 0.56);
      const Y = (v) => mt + ph - Math.min(v, o.max) / o.max * ph;
      const top = (x, y, w, hh) => { const r = Math.min(6, w / 2, hh); return 'M' + x + ' ' + (y + hh) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + hh) + 'Z'; };
      const txt = { fontFamily: 'var(--font-body)', fontVariantNumeric: 'tabular-nums' };
      const g = [];
      o.ticks.forEach((t) => {
        g.push(h('line', { key: 'g' + t, x1: ml, x2: W - mr, y1: Y(t), y2: Y(t), style: { stroke: 'var(--color-border)', strokeWidth: 1, strokeDasharray: t === 0 ? 'none' : '4 4' } }));
        g.push(h('text', { key: 'gt' + t, x: ml - 10, y: Y(t) + 4, textAnchor: 'end', style: Object.assign({ fill: 'var(--color-text-secondary)', fontSize: 12 }, txt) }, o.fmt(t)));
      });
      o.data.forEach((d, i) => {
        const cx = ml + slot * i + slot / 2, x = cx - bw / 2, y = Y(d[1]), on = o.hover === i, em = on || o.emph === i;
        g.push(h('g', { key: 'b' + i, tabIndex: 0, 'aria-label': o.tip(d), onMouseEnter: () => o.setHover(i), onMouseLeave: () => o.setHover(-1), onFocus: () => o.setHover(i), onBlur: () => o.setHover(-1), style: { cursor: 'default', outline: 'none' } },
          h('rect', { x: cx - slot / 2, y: mt - 24, width: slot, height: ph + 24 + mb, style: { fill: 'transparent' } }),
          h('path', { d: top(x, mt, bw, ph), style: { fill: 'color-mix(in srgb, ' + o.color + ' ' + (on ? 18 : 11) + '%, transparent)' } }),
          h('path', { d: top(x, y, bw, Math.max(2, mt + ph - y)), style: { fill: o.color, opacity: o.hover >= 0 && !on ? 0.75 : 1 } }),
          h('text', { x: cx, y: y - 8, textAnchor: 'middle', style: Object.assign({ fill: 'var(--color-text-primary)', fontSize: 12, fontWeight: em ? 700 : 500, stroke: 'var(--fc-panel)', strokeWidth: 4, strokeLinejoin: 'round', paintOrder: 'stroke' }, txt) }, o.fmt(d[1])),
          h('text', { x: cx, y: mt + ph + 20, textAnchor: 'middle', style: Object.assign({ fill: em ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontSize: 12, fontWeight: em ? 600 : 400 }, txt) }, String(d[0]).split('\n').map((t, k) => h('tspan', { key: k, x: cx, dy: k ? 15 : 0 }, t)))));
      });
      if (o.ref) {
        g.push(h('line', { key: 'ref', x1: ml, x2: W - mr, y1: Y(o.ref.v), y2: Y(o.ref.v), style: { stroke: 'var(--color-text-secondary)', strokeWidth: 1.5, strokeDasharray: '6 4', pointerEvents: 'none' } }));
        g.push(h('text', { key: 'reft', x: W - mr + 8, y: Y(o.ref.v) + 4, style: Object.assign({ fill: 'var(--color-text-secondary)', fontSize: 12, pointerEvents: 'none' }, txt) }, o.ref.label));
      }
      if (o.hover >= 0 && o.data[o.hover]) {
        const d = o.data[o.hover], t = o.tip(d), tw = t.length * 6.8 + 20, cx = ml + slot * o.hover + slot / 2;
        const tx = Math.max(4, Math.min(W - tw - 4, cx - tw / 2)), ty = Math.max(0, Y(d[1]) - 52);
        g.push(h('g', { key: 'tip', style: { pointerEvents: 'none' } },
          h('rect', { x: tx, y: ty, width: tw, height: 26, rx: 8, style: { fill: 'var(--color-text-primary)' } }),
          h('text', { x: tx + tw / 2, y: ty + 17, textAnchor: 'middle', style: Object.assign({ fill: 'var(--color-background)', fontSize: 12, fontWeight: 500 }, txt) }, t)));
      }
      return h('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': o.aria, style: { display: 'block', overflow: 'visible' } }, g);
    };
    const donut = (o) => {
      const S = 220, c = S / 2, r = 84, sw = 24, tot = o.segs.reduce((a, s) => a + s.v, 0);
      const cap = (sw / 2 + 3) / r;
      const pt = (a) => (c + r * Math.sin(a)).toFixed(2) + ' ' + (c - r * Math.cos(a)).toFixed(2);
      let a = 0; const g = [];
      o.segs.forEach((s, i) => {
        if (!s.v) return; const span = s.v / tot * Math.PI * 2, a0 = a + cap, a1 = Math.max(a0 + 0.001, a + span - cap); a += span;
        const on = o.hover === i, dim = o.hover >= 0 && !on;
        g.push(h('path', { key: 's' + i, d: 'M' + pt(a0) + ' A' + r + ' ' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + pt(a1), tabIndex: 0, 'aria-label': s.label + ': ' + s.v + ' flags',
          onClick: () => o.pick && o.pick(i), onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.pick && o.pick(i); } }, role: 'button', onMouseEnter: () => o.setHover(i), onMouseLeave: () => o.setHover(-1), onFocus: () => o.setHover(i), onBlur: () => o.setHover(-1),
          style: { fill: 'none', stroke: s.color, strokeWidth: on ? sw + 6 : sw, strokeLinecap: 'round', opacity: dim ? 0.35 : 1, cursor: 'pointer', outline: 'none', transition: 'opacity var(--duration-fast) var(--ease-standard), stroke-width var(--duration-fast) var(--ease-standard)' } }));
      });
      const hs = o.hover >= 0 ? o.segs[o.hover] : null, txt = { fontFamily: 'var(--font-body)', fontVariantNumeric: 'tabular-nums', textAnchor: 'middle' };
      g.push(h('text', { key: 'cv', x: c, y: c + 4, style: Object.assign({ fill: 'var(--color-text-primary)', fontSize: 34, fontWeight: 600 }, txt) }, hs ? Math.round(hs.v / tot * 100) + '%' : String(tot)));
      g.push(h('text', { key: 'cl', x: c, y: c + 26, style: Object.assign({ fill: 'var(--color-text-secondary)', fontSize: 12.5 }, txt) }, hs ? hs.v + ' of ' + tot + ' flags' : o.centre));
      return h('svg', { viewBox: '0 0 ' + S + ' ' + S, width: S, height: S, role: 'img', 'aria-label': o.aria, style: { display: 'block', overflow: 'visible', maxWidth: '100%' } }, g);
    };
    // ---------- sample data model: every number on the page comes from here ----------
    const PER = {
      today: { label: 'Today', labels: ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'], totals: [3, 4, 5, 3, 6, 5, 9, 3], sub: 'Per hour today, 07:00 to now (GMT).', xHead: 'Hour starting (GMT)', words: 'today', time: '6m 12s', ph: 0 },
      week: { label: '7 days', labels: ['6 Dec', '7 Dec', '8 Dec', '9 Dec', '10 Dec', '11 Dec', '12 Dec'], totals: [31, 28, 35, 33, 40, 36, 38], sub: 'Per day, last 7 days.', xHead: 'Day', words: 'in the last 7 days', time: '6m 40s', ph: 1 },
      month: { label: '4 weeks', labels: ['16 Nov', '23 Nov', '30 Nov', '7 Dec'], totals: [226, 248, 231, 241], sub: 'Per week (week starting), last 4 weeks.', xHead: 'Week starting', words: 'in the last 4 weeks', time: '6m 51s', ph: 2 }
    };
    const RS = [
      { id: 'nb', label: 'New beneficiary', v: '--nok-color-chart-1', share: 0.37, ov: 7, risk: [0.30, 0.45, 0.25], big: 0.30 },
      { id: 'ua', label: 'Unusual amount', v: '--nok-color-chart-2', share: 0.29, ov: 18, risk: [0.40, 0.40, 0.20], big: 0.55 },
      { id: 'pv', label: 'Payment velocity', v: '--nok-color-chart-8', share: 0.18, ov: 48, risk: [0.20, 0.45, 0.35], big: 0.25 },
      { id: 'ot', label: 'Other reasons', v: '--nok-color-chart-neutral', share: 0.16, ov: 17, risk: [0.45, 0.35, 0.20], big: 0.40, sub: 'Payee details changed, crypto payee, device and location' }
    ];
    const fmtD = (v) => { const d = new Date(v + 'T00:00:00Z'); return isNaN(d) ? v : d.getUTCDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
    const spanDays = (c) => Math.round((new Date(c.to) - new Date(c.from)) / 864e5) + 1;
    const perKey = (p, c) => p !== 'custom' ? p : spanDays(c) <= 1 ? 'today' : spanDays(c) <= 7 ? 'week' : 'month';
    const customWords = 'from ' + fmtD(st.custom.from) + ' to ' + fmtD(st.custom.to);
    const P = st.period === 'custom' ? Object.assign({}, PER[perKey(st.period, st.custom)], { label: fmtD(st.custom.from) + ' to ' + fmtD(st.custom.to), words: customWords, sub: 'Custom range, ' + customWords + ' (sample data).' }) : PER[st.period];
    const RI = { high: 0, medium: 1, low: 2 };
    const RISKW = { all: 'All risk levels', high: 'High risk', medium: 'Medium risk', low: 'Low risk' };
    const AMTW = { all: 'All amounts', over: 'Over £5,000', under: '£5,000 or less' };
    // split each bucket across reasons (stable, slightly uneven), then apply risk and amount filters
    const cells = RS.map(() => []);
    P.totals.forEach((tot, b) => {
      const w = RS.map((r, i) => r.share * (1 + 0.4 * Math.sin(1.9 * i + 1.1 * b + 0.7 * P.ph)));
      const sw = w.reduce((a, x) => a + x, 0), raw = w.map((x) => tot * x / sw), fl = raw.map(Math.floor);
      let left = tot - fl.reduce((a, x) => a + x, 0);
      raw.map((x, i) => [x - fl[i], i]).sort((a, c) => c[0] - a[0]).forEach(([, i]) => { if (left > 0) { fl[i]++; left--; } });
      fl.forEach((x, i) => cells[i].push(x));
    });
    const factor = (r) => (!st.rk.length ? 1 : st.rk.reduce((a, k) => a + r.risk[RI[k]], 0)) * (st.amount === 'all' ? 1 : st.amount === 'over' ? r.big : 1 - r.big);
    const rows = RS.map((r, i) => { let acc = 0, prev = 0; return cells[i].map((c) => { acc += c * factor(r); const v = Math.round(acc) - prev; prev += v; return v; }); });
    const rowTot = rows.map((rw) => rw.reduce((a, x) => a + x, 0));
    const oneRisk = st.rk.length === 1 ? st.rk[0] : null;
    const ovOf = (r) => Math.min(90, Math.round(r.ov * (oneRisk === 'high' ? 0.5 : oneRisk === 'low' ? 1.6 : 1)));
    const inc = RS.map((r) => !st.rs.length || st.rs.includes(r.id));
    const data = P.labels.map((l, b) => [l, rows.reduce((a, rw, i) => a + (inc[i] ? rw[b] : 0), 0)]);
    const total = data.reduce((a, d) => a + d[1], 0);
    const incTot = rowTot.reduce((a, x, i) => a + (inc[i] ? x : 0), 0);
    const ovRate = incTot ? rowTot.reduce((a, x, i) => a + (inc[i] ? x * ovOf(RS[i]) : 0), 0) / incTot : 0;
    const decided = Math.round(total * 0.84), accepted = Math.round(decided * (1 - ovRate / 100));
    const selR = st.rs.length === 1 ? RS.find((r) => r.id === st.rs[0]) : null;
    // ---------- open cases (for the stats and Patterns) ----------
    const reasonId = (x) => x === 'New beneficiary' ? 'nb' : x === 'Unusual amount' ? 'ua' : x === 'Payment velocity' ? 'pv' : 'ot';
    const lvl = (x) => x >= 70 ? 'high' : x >= 40 ? 'medium' : 'low';
    const base = [
      ['PAY-10459', '5186', 50000, '4352', 'Payment velocity', 50], ['PAY-10471', '2290', 43546, '0937', 'New beneficiary', 75],
      ['PAY-10466', '7731', 640, '4821', 'New beneficiary', 25], ['PAY-10474', '3307', 8120, '6610', 'Payee details changed', 58],
      ['PAY-10477', '1044', 1200, '4821', 'Payee details changed', 68], ['PAY-10479', '8812', 2950, '1186', 'Crypto exchange', 92],
      ['PAY-10450', '6620', 25546, '7720', 'Crypto exchange', 100], ['PAY-10481', '4561', 3400, '2209', 'Payment velocity', 44],
      ['PAY-10482', '4417', 4850, '4821', 'Unusual amount', 82], ['PAY-10485', '9034', 760, '5521', 'New beneficiary', 31],
      ['PAY-10486', '2718', 12900, '8840', 'Unusual amount', 63], ['PAY-10488', '6403', 1990, '3391', 'Payment velocity', 39]
    ].map(([id, senderAcct, amt, acct, reason, risk]) => ({ id, senderAcct, amt, acct, reason, risk }));
    const open = base.filter((c) => (!st.rs.length || st.rs.includes(reasonId(c.reason))) && (!st.rk.length || st.rk.includes(lvl(c.risk))) && (st.amount === 'all' || (st.amount === 'over' ? c.amt > 5000 : c.amt <= 5000)));
    // ---------- bar chart ----------
    const vmax = Math.max(1, ...data.map((d) => d[1]));
    const step = [1, 2, 5, 10, 20, 25, 50, 100].find((s) => vmax / s <= 5) || 100, amax = step * Math.ceil(vmax / step);
    const ticks = []; for (let t = 0; t <= amax; t += step) ticks.push(t);
    const avg = total / data.length, avgTxt = avg < 10 ? avg.toFixed(1) : String(Math.round(avg));
    const peak = data.reduce((m, d, i) => d[1] > data[m][1] ? i : m, 0);
    const color = selR ? 'var(' + selR.v + ')' : 'var(--color-primary)';
    const N = NokGrid || {};
    const RC = { nb: 1, ua: 2, pv: 8, ot: 'neutral' };
    const overChart = N.ChartBar ? h('div', { className: 'ochart' }, h(N.ChartBar, { categories: data.map((d) => d[0]), series: [{ label: selR ? selR.label : 'Flagged payments', color: selR ? RC[selR.id] : 1, values: data.map((d) => d[1]) }],
      showGridLines: true, showYAxis: true, showAxis: true, showTargetLine: true, targetValue: Math.round(avg * 10) / 10, formatValue: (v) => String(Math.round(v * 10) / 10), 'aria-label': 'Flagged payments ' + P.words + ': ' + data.map((d) => d[0] + ' ' + d[1]).join(', ') + '. Average ' + avgTxt + '.' })) : null;
    // ---------- donut ----------
    const rtot = rowTot.reduce((a, x) => a + x, 0), focus = st.dhover >= 0 ? st.dhover : selR ? RS.indexOf(selR) : -1;
    const pickReason = (id) => set({ rs: selR && selR.id === id ? [] : [id], hover: -1 });
    const reasons = RS.map((r, i) => ({
      label: r.label, sub: r.sub || '', count: String(rowTot[i]), share: rtot ? Math.round(rowTot[i] / rtot * 100) + '%' : '0%', ov: ovOf(r) + '%',
      pressed: st.rs.includes(r.id) ? 'true' : 'false', pick: () => pickReason(r.id),
      pickLabel: (selR && selR.id === r.id ? 'Stop filtering by ' : 'Filter the page by ') + r.label,
      dotStyle: 'flex: none; width: 10px; height: 10px; margin-top: 5px; border-radius: var(--radius-full); background: var(' + r.v + ')',
      ovStyle: 'padding-top: var(--space-sm); color: var(--color-text-primary)' + (ovOf(r) >= 40 ? '; font-weight: 700' : ''),
      hover: () => set({ dhover: i })
    }));
    const reasonDonut = N.ChartDonut ? h(N.ChartDonut, { slices: RS.map((r, i) => ({ label: r.label, value: rowTot[i], color: RC[r.id] })).filter((x) => x.value > 0), showCentreValue: true, centreValue: String(rtot), showCentreLabel: true, centreLabel: 'flags ' + P.words.replace('in the ', ''), showLegend: false,
      'aria-label': 'Share of ' + rtot + ' flags ' + P.words + ' by top reason: ' + RS.map((r, i) => r.label + ' ' + rowTot[i]).join(', ') + '.' }) : null;
    // ---------- patterns ----------
    const groups = [
      { id: 'mule', label: 'Possible mule account', v: '--fc-s1', test: (c) => c.acct === '4821' },
      { id: 'crypto', label: 'Crypto payees', v: '--fc-s3', test: (c) => c.reason === 'Crypto exchange' },
      { id: 'velocity', label: 'Signal check', v: '--fc-s2', test: (c) => c.reason === 'Payment velocity' }
    ];
    const stats2 = groups.map((gr) => {
      const cs = open.filter(gr.test), n = cs.length;
      return Object.assign({}, gr, { cs, n, total: cs.reduce((t, c) => t + c.amt, 0), risk: n ? Math.round(cs.reduce((t, c) => t + c.risk, 0) / n) : 0, high: cs.filter((c) => c.risk >= 70).length, shown: !st.hidden[gr.id] });
    });
    const vis = stats2.filter((g2) => g2.shown && g2.n);
    const W = st.bw || 900, H = Math.max(300, st.bh || 380), ml = 64, mr = 24, mt = 24, mb = 44, pw = W - ml - mr, ph = H - mt - mb, YMAX = 80000;
    const X = (v) => ml + v / 100 * pw, Y = (v) => mt + ph - Math.min(v, YMAX) / YMAX * ph, R = (n) => n ? 10 + Math.sqrt(n) * 22 : 0;
    const gbp = (v) => '£' + (v >= 1000 ? Math.round(v / 1000) + 'k' : v);
    const hov = st.phover && vis.find((x) => x.label === st.phover);
    const sm = { fill: 'var(--color-text-secondary)', fontSize: 12, fontFamily: 'var(--font-body)', fontVariantNumeric: 'tabular-nums' };
    const g = [];
    [0, 25, 50, 75, 100].forEach((t) => {
      g.push(h('line', { key: 'gx' + t, x1: X(t), x2: X(t), y1: mt, y2: mt + ph, style: { stroke: 'var(--color-border)', strokeDasharray: t ? '4 4' : 'none' } }));
      g.push(h('text', { key: 'tx' + t, x: X(t), y: mt + ph + 20, textAnchor: 'middle', style: sm }, t + '%'));
    });
    [0, 20000, 40000, 60000, 80000].forEach((t) => {
      g.push(h('line', { key: 'gy' + t, x1: ml, x2: ml + pw, y1: Y(t), y2: Y(t), style: { stroke: 'var(--color-border)', strokeDasharray: t ? '4 4' : 'none' } }));
      g.push(h('text', { key: 'ty' + t, x: ml - 10, y: Y(t) + 4, textAnchor: 'end', style: sm }, gbp(t)));
    });
    g.push(h('line', { key: 'ref', x1: X(70), x2: X(70), y1: mt, y2: mt + ph, style: { stroke: 'var(--color-text-secondary)', strokeWidth: 1.5, strokeDasharray: '6 4' } }));
    g.push(h('text', { key: 'refl', x: X(70) + 6, y: mt + 12, style: sm }, 'High risk (70%+)'));
    g.push(h('text', { key: 'xl', x: ml + pw / 2, y: H - 2, textAnchor: 'middle', style: sm }, 'Average risk score'));
    g.push(h('text', { key: 'yl', x: 0, y: 0, transform: 'translate(14 ' + (mt + ph / 2) + ') rotate(-90)', textAnchor: 'middle', style: sm }, 'Money at stake'));
    vis.slice().sort((a, c) => c.n - a.n).forEach((gr) => {
      const cx = X(gr.risk), cy = Y(gr.total), r = R(gr.n);
      const LW = 170, hits = (x0, x1) => x1 > W - 4 || x0 < 4 || vis.some((o) => o !== gr && X(o.risk) + R(o.n) > x0 && X(o.risk) - R(o.n) < x1 && Math.abs(Y(o.total) - cy) < R(o.n) + 20);
      const right = !hits(cx + r + 8, cx + r + 8 + LW), lx = right ? cx + r + 8 : cx - r - 8, anchor = right ? 'start' : 'end';
      const lab = gr.label + ': ' + gr.n + ' open ' + (gr.n === 1 ? 'case' : 'cases') + ', ' + gbp(gr.total) + ' at stake, average risk ' + gr.risk + '%';
      g.push(h('g', { key: gr.id, className: 'bub', tabIndex: 0, role: 'img', 'aria-label': lab,
        onMouseEnter: () => set({ phover: gr.label }), onMouseLeave: () => set({ phover: null }), onFocus: () => set({ phover: gr.label }), onBlur: () => set({ phover: null }) },
        h('circle', { cx, cy, r, style: { fill: 'color-mix(in srgb, var(' + gr.v + ') 30%, transparent)', stroke: 'var(' + gr.v + ')', strokeWidth: st.phover === gr.label ? 3 : 1.5 } }),
        h('text', { x: cx, y: cy + 8, textAnchor: 'middle', className: 'fc-keep', style: { fill: 'var(--color-text-primary)', fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-body)' } }, gr.n),
        h('text', { x: lx, y: cy - 2, textAnchor: anchor, style: { fill: 'var(--color-text-primary)', fontSize: 12.5, fontWeight: 600, fontFamily: 'var(--font-body)' } }, gr.label),
        h('text', { x: lx, y: cy + 15, textAnchor: anchor, style: sm }, gr.n + (gr.n === 1 ? ' case · ' : ' cases · ') + gbp(gr.total))));
    });
    const bubble = h('svg', { width: '100%', height: '100%', viewBox: '0 0 ' + W + ' ' + H, style: { display: 'block', overflow: 'visible', position: 'absolute', inset: 0 }, role: 'group', 'aria-label': 'Open cases by pattern' }, g);
    const legend = stats2.map((gr) => ({ label: gr.label + ' (' + gr.n + ')', pressed: gr.shown ? 'true' : 'false',
      toggle: () => set({ hidden: Object.assign({}, st.hidden, { [gr.id]: gr.shown }), phover: null }),
      dot: 'width: 10px; height: 10px; border-radius: var(--radius-full); ' + (gr.shown ? 'background: color-mix(in srgb, var(' + gr.v + ') 30%, transparent); border: 1.5px solid var(' + gr.v + ')' : 'border: 1.5px solid var(--color-text-tertiary)') }));
    const dot = (v) => 'flex: none; width: 10px; height: 10px; margin-top: var(--space-xs); border-radius: var(--radius-full); background: var(' + v + ')';
    const money = (v) => '£' + v.toLocaleString('en-GB');
    const copy = {
      mule: (s) => [s.n + (s.n === 1 ? ' case pays' : ' cases pay') + ' account ending 4821', money(s.total) + ' from ' + s.n + (s.n === 1 ? ' sender' : ' senders') + ', each with a different payee name.', 'Review these cases'],
      crypto: (s) => [s.n + ' crypto exchange ' + (s.n === 1 ? 'payment' : 'payments') + ', ' + s.high + ' high risk', money(s.total) + ' in total. One release is waiting for confirmation.', 'Review crypto cases'],
      velocity: (s) => [s.n + ' payment velocity ' + (s.n === 1 ? 'case' : 'cases'), 'Velocity flags are overridden 48% of the time. Check the evidence closely.', 'Review velocity cases']
    };
    const patterns = stats2.filter((s) => s.shown).map((s) => {
      const [title, body, cta] = s.n ? copy[s.id](s) : ['No open cases with these filters', 'This pattern has open cases outside the current filters.', ''];
      const goCases = () => { try { window.sessionStorage.setItem('fc.queueFocus', JSON.stringify({ label: s.label, ids: s.cs.map((c) => c.id) })); } catch (e) {} };
      return { kind: s.label, title, body, cta, hasCta: !!s.n, href: s.n ? '#/cases' : null, go: goCases, dot: dot(s.v), style: 'text-decoration: none; color: inherit' + (s.n ? '' : '; opacity: 0.6; pointer-events: none') };
    });
    const matched = open.filter((c) => groups.some((gr) => gr.test(c))).length;
    // ---------- filter chips ----------
    const chips = [];
    if (st.period !== 'today') chips.push({ label: st.period === 'custom' ? P.label : 'Last ' + P.label, removeLabel: 'Remove filter: period, back to today', remove: () => set({ period: 'today', hover: -1, dhover: -1 }) });
    st.rs.forEach((id) => { const r = RS.find((x) => x.id === id); chips.push({ label: r.label, removeLabel: 'Remove filter: ' + r.label, remove: () => set({ rs: st.rs.filter((x) => x !== id), hover: -1 }) }); });
    st.rk.forEach((k) => chips.push({ label: RISKW[k], removeLabel: 'Remove filter: ' + RISKW[k], remove: () => set({ rk: st.rk.filter((x) => x !== k), hover: -1 }) }));
    if (st.amount !== 'all') chips.push({ label: AMTW[st.amount], removeLabel: 'Remove filter: ' + AMTW[st.amount], remove: () => set({ amount: 'all', hover: -1 }) });
    const scope = [st.rs.map((id) => RS.find((x) => x.id === id).label.toLowerCase()).join(' or '), st.rk.map((k) => RISKW[k].toLowerCase()).join(' or '), st.amount !== 'all' ? AMTW[st.amount].toLowerCase() : ''].filter(Boolean).join(', ');

    // ---------- filter panel: edits a draft, applied with the primary button ----------
    const dr = st.draft || { period: st.period, custom: st.custom, rs: st.rs, rk: st.rk, amount: st.amount, customOn: st.period === 'custom' };
    const setDr = (o) => set({ draft: Object.assign({}, dr, o) });
    const menuIs = (id) => st.fpMenu === id, toggleMenu = (id) => () => set({ fpMenu: menuIs(id) ? null : id });
    const secOpen = (id) => !!st.fpSec[id], toggleSec = (id) => () => set({ fpSec: Object.assign({}, st.fpSec, { [id]: !secOpen(id) }) });
    const PERW = { today: 'Today', week: 'Last 7 days', month: 'Last 4 weeks' };
    const dateBad = !dr.custom.from || !dr.custom.to || dr.custom.from > dr.custom.to;
    const multi = (key, id, label, allLabel, opts) => ({ type: 'group', id, label, open: secOpen(id), onToggle: toggleSec(id),
      options: [{ label: allLabel, all: true, checked: !dr[key].length, onChange: () => setDr({ [key]: [] }) }]
        .concat(opts.map(([v, l]) => ({ label: l, checked: dr[key].includes(v), onChange: () => setDr({ [key]: dr[key].includes(v) ? dr[key].filter((x) => x !== v) : dr[key].concat([v]) }) }))) });
    const fpFields = [
      { type: 'menu', id: 'period', label: 'Period', value: dr.period === 'custom' ? fmtD(dr.custom.from) + ' to ' + fmtD(dr.custom.to) : PERW[dr.period], open: menuIs('period'), onToggle: toggleMenu('period'),
        chips: Object.keys(PERW).map((k) => ({ label: PERW[k], on: dr.period === k && !dr.customOn, pick: () => set({ draft: Object.assign({}, dr, { period: k, customOn: false }), fpMenu: null }) }))
          .concat([{ label: 'Custom range', on: !!dr.customOn, pick: () => setDr({ customOn: true }) }]),
        custom: { on: !!dr.customOn, type: 'date', max: '2026-12-14', fromLabel: 'From', toLabel: 'To', from: dr.custom.from, to: dr.custom.to,
          onFrom: (v) => setDr({ custom: Object.assign({}, dr.custom, { from: v }) }), onTo: (v) => setDr({ custom: Object.assign({}, dr.custom, { to: v }) }),
          error: dateBad ? 'Pick a From date on or before the To date.' : '', canApply: !dateBad,
          apply: () => set({ draft: Object.assign({}, dr, { period: 'custom' }), fpMenu: null }) } },
      { type: 'menu', id: 'amount', label: 'Amount range', value: AMTW[dr.amount], open: menuIs('amount'), onToggle: toggleMenu('amount'),
        chips: Object.keys(AMTW).map((k) => ({ label: AMTW[k], on: dr.amount === k, pick: () => set({ draft: Object.assign({}, dr, { amount: k }), fpMenu: null }) })) },
      multi('rs', 'reason', 'Reason', 'All reasons', RS.map((r) => [r.id, r.label])),
      multi('rk', 'risk', 'Risk level', 'All risk levels', [['high', 'High (70% or more)'], ['medium', 'Medium (40 to 69%)'], ['low', 'Low (under 40%)']])
    ];
    const drDirty = dr.period !== 'today' || dr.rs.length || dr.rk.length || dr.amount !== 'all';
    const closeFp = () => set({ fpOpen: false, fpMenu: null, draft: null });
    const csvOut = () => {
      const lines = [[P.xHead, 'Flagged payments']].concat(data.map((d) => [d[0], d[1]]));
      try { const blob = new Blob([lines.map((l) => l.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'fraud-patterns.csv'; a.click(); } catch (e) {}
    };
    const fpEl = st.fpOpen ? fpPanel({ title: 'Filter', theme: this.props.theme === 'Dark' ? 'dark' : 'light', pos: st.fpPos, onClose: closeFp, fields: fpFields,
      left: drDirty ? { label: 'Reset', onClick: () => set({ draft: { period: 'today', custom: dr.custom, rs: [], rk: [], amount: 'all', customOn: false }, fpMenu: null }) } : { label: 'Download report', onClick: csvOut },
      primary: { label: 'Show results', disabled: dr.period === 'custom' && dateBad,
        onClick: () => set({ period: dr.period, custom: dr.custom, rs: dr.rs, rk: dr.rk, amount: dr.amount, fpOpen: false, fpMenu: null, draft: null, hover: -1, dhover: -1 }) } }) : null;
    const __r = {
      themeId: this.props.theme === 'Dark' ? 'dark' : 'light',
      navLinks: [{ label: 'Case review', href: '#/cases', icon: 'briefcase' }, { label: 'Fraud patterns', href: '#/patterns', icon: 'shield', current: true }, { label: 'Reports', href: '#', icon: 'chart' }],
      navUser: { name: 'Tomas Nunez', role: 'Operations analyst' },
      periods: Object.keys(PER).map((id) => ({ label: PER[id].label, pressed: st.period === id ? 'true' : 'false', pick: () => set({ period: id, hover: -1, dhover: -1 }) })),
      resetAll: () => set({ period: 'today', rs: [], rk: [], amount: 'all', hover: -1, dhover: -1, hidden: {} }),
      noFilters: !chips.length, hasChips: !!chips.length, chips,
      stFlagged: String(total), stFlaggedLabel: 'Payments flagged ' + P.words,
      stOpen: String(open.length),
      stAgree: decided ? Math.round(accepted / decided * 100) + '%' : 'None yet',
      stAgreeLabel: 'AI advice accepted (' + accepted + '/' + decided + ')',
      stTime: P.time, stTimeLabel: 'Median decision time, ' + P.words.replace('in the ', ''),
      overSub: P.sub + (scope ? ' Filtered to ' + scope + '.' : ''),
      seriesName: selR ? selR.label : 'All flagged payments',
      seriesDot: 'width: 10px; height: 10px; border-radius: 3px; background: ' + color,
      overFoot: total + ' flagged ' + P.words + '. Busiest: ' + data[peak][0] + ' with ' + data[peak][1] + '.',
      overEmpty: total === 0, showChart: total > 0 && st.view === 'chart', showTable: total > 0 && st.view === 'table',
      chartPressed: st.view === 'chart' ? 'true' : 'false', tablePressed: st.view === 'table' ? 'true' : 'false',
      showChartView: () => set({ view: 'chart' }), showTableView: () => set({ view: 'table' }),
      xHead: P.xHead, series: data.map((d) => ({ x: d[0], value: String(d[1]) })), overChart,
      donutEmpty: rtot === 0, donutShown: rtot > 0, reasonDonut, reasons, unhoverReason: () => set({ dhover: -1 }),
      bubble, legend, patterns, patternCount: String(vis.length), bubbleEmpty: !vis.length, bubbleShown: !!vis.length, hasTip: !!hov,
      tipStyle: hov ? 'left: ' + Math.min(75, Math.max(25, X(hov.risk) / W * 100)) + '%; top: ' + ((Y(hov.total) - R(hov.n)) / H * 100) + '%' : '',
      tipTitle: hov ? hov.label + ' · ' + hov.n + (hov.n === 1 ? ' case' : ' cases') : '', tipBody: hov ? gbp(hov.total) + ' at stake · average risk ' + hov.risk + '% · ' + hov.high + ' high risk' : '',
      bubbleNote: matched + ' of ' + open.length + ' open cases' + (scope ? ' (' + scope + ')' : '') + ' match a pattern.'
    };
    return Object.assign(__r, { nkYes: true, nkNo: false, fpEl, filterOpen: st.fpOpen ? 'true' : 'false', filterLabel: chips.length ? 'Filter · ' + chips.length : 'Filter', toggleFilters: (e) => { if (st.fpOpen) return closeFp(); const r = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null; set({ fpOpen: true, fpMenu: null, draft: null, fpPos: r ? { left: r.left, top: r.bottom + 8 } : null }); },
      resetState: chips.length ? 'default' : 'disabled',
      patTitle: 'Patterns', patState: vis.length ? 'default' : 'empty',
      patActions: N.Checkbox ? h('div', { className: 'pat-cbs', role: 'group', 'aria-label': 'Show patterns on the chart' }, stats2.map((gr) => h('span', { key: gr.id, className: 'pat-cb', style: { '--pc': 'var(' + gr.v + ')' } }, h(N.Checkbox, { label: gr.label + ' (' + gr.n + ')', checked: gr.shown, onChange: () => set({ hidden: Object.assign({}, st.hidden, { [gr.id]: gr.shown }), phover: null }) })))) : null,
      overActions: N.TabGroup ? h(N.TabGroup, { appearance: 'filled', width: 'intrinsic', activeIndex: st.view === 'table' ? 1 : 0, onActiveIndexChange: (i) => set({ view: i ? 'table' : 'chart' }), 'aria-label': 'View as' }, h(N.Tab, { label: 'Chart', size: 'small' }), h(N.Tab, { label: 'Table', size: 'small' })) : null,
      overState: total ? 'default' : 'empty', donutState: rtot ? 'default' : 'empty',
      hsHeader: N.TableRow ? h(N.TableRow, null, [['Account', 150], ['Payee names used', 0], ['Cases', 72], ['Senders', 72], ['Total', 112], ['First seen', 112], ['Payee check', 136]].map(([l, w], i) => h(N.TableHeaderCell, { key: l, label: l, columnType: i >= 2 && i <= 4 ? 'numeric' : 'text', style: w ? { width: w, flex: 'none' } : { flex: '1 1 0', minWidth: 200 } }))) : null,
      hotspots: [['20-41-77 ••4821', 'Northgate Trade Supplies Ltd, J. Okoro, M. Ferreira', '3', '3', 'GBP 6,690', 'Today 13:43', 'No exact match', 'error'], ['04-00-75 ••7720', 'Coinflow Exchange', '4', '4', 'GBP 2,140', '8 Dec', 'Exact match', 'success'], ['30-96-26 ••0937', 'Halden Logistics, Halden Logistic Ltd', '2', '1', 'GBP 17,460', '10 Dec', 'Close match', 'warning']]
        .map(([acct, names, cases, senders, total2, first, check, checkVariant]) => ({ acct, names, cases, senders, total: total2, first, check, checkVariant, w1: 'width: 180px', w2: 'width: 320px', w3: 'width: 96px', w4: 'width: 140px' })) });
  }
}

export default class FraudPatterns extends FraudPatternsLogic {
  static defaultProps = {"theme":"Light"};
  render() {
    const v: any = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div data-theme={v.themeId} style={{"minHeight":"100vh","display":"flex","alignItems":"stretch","background":"var(--color-background)","color":"var(--color-text-primary)","fontFamily":"var(--font-body)","fontSize":"var(--text-body)","lineHeight":"var(--leading-body)"}}>
        {" "}
        <div className="nk-side" style={{"position":"sticky","top":"0","height":"100vh","flex":"none","display":"flex"}}>
          {" "}
          <NokGrid.Sidebar showBorder={v.nkYes} defaultCollapsed={typeof window !== 'undefined' && window.innerWidth < 900}>
            {" "}
            <NokGrid.SidebarHeader showLogo={v.nkNo} title="FraudChek" subtext="Intelligent protection" showChevron={v.nkNo} />
            {" "}
            <NokGrid.SidebarContent>
              {" "}
              <NokGrid.SidebarGroup label="Workspace">
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="Inbox" label="Case review" href="#/cases" />
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="ShieldAlert" label="Fraud patterns" href="#/patterns" state="active" ariaCurrent="page" />
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="Cpu" label="Chekr" href="#/chekr" />
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="BarChart3" label="Reports" href="#/reports" />
                {" "}
              </NokGrid.SidebarGroup>
              {" "}
            </NokGrid.SidebarContent>
            {" "}
            <NokGrid.SidebarFooter profileInitials="TN" profileName="Tomas Nunez" profileEmail="Operations analyst" />
            {" "}
          </NokGrid.Sidebar>
          {" "}
        </div>
        {" "}
        <main className="motion-rise-in fc-main">
          {" "}
          <div className="ph-row">
            {" "}
            <div className="fc-ph" style={{"flex":"1 1 auto","minWidth":"0"}}>
              <h1 className="fc-ph-title">
                {"Fraud patterns"}
              </h1>
            </div>
            {" "}
            <div className="fp-anchor" role="group" aria-label="Filters">
              {" "}
              <button type="button" className="fp-tbtn" aria-expanded={v.filterOpen} aria-haspopup="dialog" onClick={v.toggleFilters}>
                {" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z" />
                </svg>
                {" "}{v.filterLabel}{" "}
              </button>
              {" "}{v.fpEl}{" "}
            </div>
            {" "}
          </div>
          {" "}
          {v.hasChips ? (
            <>
              {" "}
              <section aria-label="Active filters" className="fbar3">
                {" "}
                <div className="chips">
                  {" "}
                  {(v.chips || []).map((c: any, c_i: number) => (
                    <React.Fragment key={c_i}>
                      {" "}
                      <NokGrid.Chip appearance="selected" size="small" label={c.label} removable={v.nkYes} onRemove={c.remove} />
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                  <NokGrid.Button variant="tertiary" size="sm" icon="FilterX" iconPosition="left" onClick={v.resetAll}>
                    {"Reset filters"}
                  </NokGrid.Button>
                  {" "}
                </div>
                {" "}
              </section>
              {" "}
            </>
          ) : null}
          {" "}
          <div role="status" aria-live="polite" className="kpis" style={{"display":"grid","gridTemplateColumns":"repeat(4, minmax(0, 1fr))","gap":"var(--space-lg)"}}>
            {" "}
            <NokGrid.Kpi size="md" value={v.stFlagged} label={v.stFlaggedLabel} />
            {" "}
            <NokGrid.Kpi size="md" value={v.stOpen} label="Open cases now" />
            {" "}
            <NokGrid.Kpi size="md" value={v.stAgree} label={v.stAgreeLabel} />
            {" "}
            <NokGrid.Kpi size="md" value={v.stTime} label={v.stTimeLabel} />
            {" "}
          </div>
          {" "}
          <section aria-label="Patterns">
            {" "}
            <NokGrid.ChartFrame className="nk-frame" title={v.patTitle} subtitle="Open cases only. Bubble size is the number of cases." showActions={v.nkYes} actions={v.patActions} showFootnote={v.nkYes} footnote={v.bubbleNote} state={v.patState} emptyText="No open cases match a pattern with these filters.">
              {" "}
              <div className="pgrid" style={{"display":"grid","gridTemplateColumns":"minmax(0, 1fr) 320px","gap":"var(--space-lg)","alignItems":"stretch"}}>
                {" "}
                <figure ref={this.setFig} className="fc-chart-scroll fp-bubble" style={{"margin":"0","position":"relative","minWidth":"0","minHeight":"300px"}}>
                  {" "}{v.bubble}{" "}
                  {v.hasTip ? (
                    <>
                      {" "}
                      <div className="tip" role="status" style={sx(v.tipStyle)}>
                        <strong>
                          {v.tipTitle}
                        </strong>
                        <br />
                        {v.tipBody}
                      </div>
                      {" "}
                    </>
                  ) : null}
                  {" "}
                </figure>
                {" "}
                <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                  {" "}
                  {(v.patterns || []).map((p: any, p_i: number) => (
                    <React.Fragment key={p_i}>
                      {" "}
                      <a className="pat" href={p.href} style={sx(p.style)} onClick={p.go}>
                        {" "}
                        <span style={sx(p.dot)} aria-hidden="true" />
                        {" "}
                        <span style={{"display":"flex","flexDirection":"column","gap":"2px","minWidth":"0"}}>
                          {" "}
                          <span className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                            {p.kind}
                          </span>
                          {" "}
                          <span className="body-strong">
                            {p.title}
                          </span>
                          {" "}
                          <span className="body-sm" style={{"color":"var(--color-text-secondary)"}}>
                            {p.body}
                          </span>
                          {" "}
                          {p.hasCta ? (
                            <>
                              <span className="body-sm" style={{"fontWeight":"600","color":"var(--nok-color-text-link)","textDecoration":"underline","textUnderlineOffset":"3px"}}>
                                {p.cta}
                              </span>
                            </>
                          ) : null}
                          {" "}
                        </span>
                        {" "}
                      </a>
                      {" "}
                    </React.Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </NokGrid.ChartFrame>
            {" "}
          </section>
          {" "}
          <div className="cgrid">
            {" "}
            <section aria-label="Flagged payments over time" style={{"minWidth":"0"}}>
              {" "}
              <NokGrid.ChartFrame className="nk-frame" title="Flagged payments over time" subtitle={v.overSub} showActions={v.nkYes} actions={v.overActions} showFootnote={v.nkYes} footnote={v.overFoot} state={v.overState} emptyText="No flagged payments match these filters. Change or reset the filters." style={{"height":"100%"}}>
                {" "}
                {v.showChart ? (
                  <>
                    {v.overChart}
                  </>
                ) : null}
                {" "}
                {v.showTable ? (
                  <>
                    {" "}
                    <table className="t" style={{"minWidth":"0"}}>
                      <thead>
                        <tr>
                          <th scope="col" style={{"width":"50%"}}>
                            {v.xHead}
                          </th>
                          <th scope="col" style={{"width":"50%","textAlign":"right"}}>
                            {"Flagged payments"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {(v.series || []).map((b: any, b_i: number) => (
                          <React.Fragment key={b_i}>
                            <tr>
                              <th scope="row" style={{"fontWeight":"400"}}>
                                {b.x}
                              </th>
                              <td style={{"textAlign":"right","fontVariantNumeric":"tabular-nums"}}>
                                {b.value}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </>
                ) : null}
                {" "}
              </NokGrid.ChartFrame>
              {" "}
            </section>
            {" "}
            <section aria-label="Top reasons" style={{"minWidth":"0"}}>
              {" "}
              <NokGrid.ChartFrame className="nk-frame" title="Top reasons and how often analysts disagree" subtitle="Share of flags by the AI’s top reason." showFootnote={v.nkYes} footnote="Bold: overridden 40% or more, so the signal may be too sensitive." state={v.donutState} emptyText="No flags match these filters." style={{"height":"100%"}}>
                {" "}
                <div style={{"display":"flex","justifyContent":"center","paddingBottom":"var(--space-md)"}}>
                  <div className="fc-metric-donut">{v.reasonDonut}</div>
                </div>
                {" "}
                <table className="rt">
                  <thead>
                    <tr>
                      <th scope="col">
                        {"Reason"}
                      </th>
                      <th scope="col">
                        {"Flags"}
                      </th>
                      <th scope="col">
                        {"Share"}
                      </th>
                      <th scope="col">
                        {"Overridden"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(v.reasons || []).map((r: any, r_i: number) => (
                      <React.Fragment key={r_i}>
                        <tr>
                          <td>
                            <button type="button" className="rbtn" aria-pressed={r.pressed} onClick={r.pick} aria-label={r.pickLabel}>
                              <span aria-hidden="true" style={sx(r.dotStyle)} />
                              <span>
                                {r.label}
                                {r.sub ? (
                                  <>
                                    <br />
                                    <span style={{"color":"var(--color-text-secondary)","fontWeight":"400"}}>
                                      {r.sub}
                                    </span>
                                  </>
                                ) : null}
                              </span>
                            </button>
                          </td>
                          <td style={{"paddingTop":"var(--space-sm)"}}>
                            <strong>
                              {r.count}
                            </strong>
                          </td>
                          <td style={{"paddingTop":"var(--space-sm)","color":"var(--color-text-secondary)"}}>
                            {r.share}
                          </td>
                          <td style={sx(r.ovStyle)}>
                            {r.ov}
                          </td>
                        </tr>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
                {" "}
              </NokGrid.ChartFrame>
              {" "}
            </section>
            {" "}
          </div>
          {" "}
          <section aria-labelledby="hs-h" style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
            {" "}
            <div className="fc-ph">
              <h2 id="hs-h" className="fc-ph-title" style={{"fontSize":"var(--nok-typography-heading-lg-font-size)","lineHeight":"var(--nok-typography-heading-lg-line-height)"}}>
                {"Beneficiary hotspots"}
              </h2>
              <p className="fc-ph-sub">
                {"Accounts that appear in two or more flagged payments in the last 7 days."}
              </p>
            </div>
            {" "}
            <div className="fc-hscroll" style={{"overflowX":"auto"}}>
              {" "}
              <NokGrid.Table density="comfortable" variant="dividers" header={v.hsHeader}>
                {" "}
                {(v.hotspots || []).map((hs: any, hs_i: number) => (
                  <React.Fragment key={hs_i}>
                    {" "}
                    <NokGrid.TableRow>
                      {" "}
                      <NokGrid.TableCell value={hs.acct} className="hc1" />
                      {" "}
                      <NokGrid.TableCell value={hs.names} className="hc2" />
                      {" "}
                      <NokGrid.TableCell columnType="numeric" value={hs.cases} className="hc3" />
                      {" "}
                      <NokGrid.TableCell columnType="numeric" value={hs.senders} className="hc3" />
                      {" "}
                      <NokGrid.TableCell columnType="numeric" value={hs.total} className="hc4" />
                      {" "}
                      <NokGrid.TableCell value={hs.first} className="hc4" />
                      {" "}
                      <NokGrid.TableCell columnType="status" badgeAppearance="tinted" badgeLabel={hs.check} badgeVariant={hs.checkVariant} className="hc5" />
                      {" "}
                    </NokGrid.TableRow>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
              </NokGrid.Table>
              {" "}
            </div>
            {" "}
          </section>
          {" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
