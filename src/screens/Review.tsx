// @ts-nocheck
// Generated from the Fraud Chek design canvas (Main.dc.html). Logic is kept as designed;
// the markup was converted from the canvas template to JSX.
import React from 'react';
import ReactDOM from 'react-dom';
import { NokGrid } from '../nokgrid';
import { sx } from '../lib/sx';
import { getCase, caseDetails, gbp, poundsShort } from '../lib/cases';
import { getState, decide, claim as storeClaim, opened, addNote } from '../lib/store';

const css = "body{margin:0}\na{color:var(--color-text-primary);text-decoration-color:var(--color-primary);text-underline-offset:3px;transition:text-decoration-color var(--duration-fast) var(--ease-standard)}a:hover{text-decoration-thickness:2px}\nbutton:focus-visible,a:focus-visible,select:focus-visible,[tabindex=\"-1\"]:focus{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.sk{background:var(--color-muted);border-radius:var(--radius-sm);animation:pulse var(--duration-slower) var(--ease-standard) infinite alternate}\n.seg{display:inline-flex;gap:2px;padding:3px;border-radius:var(--radius-full);background:var(--color-surface-secondary);border:var(--fc-hairline) solid var(--color-border-subtle)}\n.seg button{all:unset;box-sizing:border-box;min-height:36px;padding:0 var(--space-md);border-radius:var(--radius-full);font-size:var(--text-small);color:var(--color-text-secondary);cursor:pointer;display:inline-flex;align-items:center;transition:background-color var(--duration-fast) var(--ease-standard),color var(--duration-fast) var(--ease-standard)}\n.seg button:hover{color:var(--color-text-primary)}\n.seg button[aria-pressed=\"true\"]{background:var(--fc-panel);color:var(--color-text-primary);font-weight:600;box-shadow:var(--shadow-sm)}\n.seg button:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.rc{border:1px solid var(--nok-color-border-default);border-radius:var(--nok-spacing-radius-lg);padding:var(--nok-spacing-component-lg);background:var(--nok-color-background-surface)}\n.rc.on{border-color:var(--nok-color-border-focus);box-shadow:inset 0 0 0 1px var(--nok-color-border-focus);background:var(--nok-color-background-brand-subtle)}\n.rc.off{opacity:.6}";

class ReviewLogic extends React.Component<any, any> {
  constructor(props) {
    super(props);
    const st = props.start || '';
    this.c = getCase(props.case); this.d = caseDetails(this.c);
    const prior = !st && getState().decisions[this.c.id];
    const s = { choice: null, reason: '', note: '', step: 'choose', showErrors: false, open: { r1: true }, helpOpen: false, revealed: false, stale: (props.scenario === 'Stale evidence'), refreshed: false, caseNote: '', caseNoteErr: '', noteSaving: false, savedNotes: [], referral: 'pending', missingFixed: false, hoverWeek: -1, cxRange: 12, cxMeasure: 'value' };
    if (st === 'accept-choose') { s.choice = 'accept'; }
    if (st === 'accept-confirm') { s.choice = 'accept'; s.step = 'confirm'; }
    if (st === 'override-invalid') { s.choice = 'override'; s.note = 'Called'; s.showErrors = true; }
    if (st === 'override-confirm') { s.choice = 'override'; s.reason = 'verified'; s.note = 'Called Daniel Whitmore on the number held on file at 14:15. He confirmed the invoice from Northgate and the new payee details.'.replace('Daniel Whitmore', this.c.sender).replace('Northgate', this.c.payee.split(' ')[0]); s.step = 'confirm'; }
    if (st === 'submitting') { s.choice = 'override'; s.reason = 'verified'; s.note = 'Called customer on number held on file; invoice and payee confirmed.'; s.step = 'submitting'; }
    if (['accepted', 'pending', 'released', 'failed', 'unknown', 'referred'].indexOf(st) >= 0) { s.step = st; s.choice = st === 'accepted' ? 'accept' : (st === 'referred' ? null : 'override'); s.reason = 'verified'; }
    if (st === 'accepted-created') { s.step = 'accepted'; s.choice = 'accept'; s.referral = 'created'; }
    if (prior) { s.step = prior.outcome; s.choice = prior.outcome === 'accepted' ? 'accept' : (prior.outcome === 'referred' ? null : 'override'); s.reason = prior.reason || 'verified'; s.note = prior.note || ''; s.referral = 'created'; }
    this.state = s;
    this.timers = [];
  }
  componentDidMount() {
    const sc = this.props.scenario || 'Live case';
    if (!this.props.start && ['Loading', 'Read-only (another analyst)', 'Resolved'].indexOf(sc) < 0) {
      opened(this.c.id);
      if (!this.c.by && !getState().decisions[this.c.id]) storeClaim([this.c.id]);
    }
  }
  componentWillUnmount() { this.timers.forEach(clearTimeout); }
  componentDidUpdate(pp, ps) {
    if (ps && ps.step !== 'confirm' && this.state.step === 'confirm') { const el = document.getElementById('confirm-box'); if (el) el.focus(); }
    // Record real decisions (not the canvas demo states opened with ?start=) so the queue and reports see them.
    const outcomes = ['accepted', 'pending', 'released', 'failed', 'unknown', 'referred'];
    if (!this.props.start && ps && ps.step !== this.state.step && outcomes.indexOf(this.state.step) >= 0) {
      decide(this.c.id, this.state.step, this.state.reason, this.state.note.trim());
    }
    if (ps && this.state.savedNotes.length > ps.savedNotes.length) addNote(this.c.id);
  }
  later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }
  renderVals() {
    const s = this.state;
    const sc = this.props.scenario || 'Live case';
    const outcomePref = this.props.releaseOutcome || 'Succeeds';
    const isLoading = sc === 'Loading';
    const isReadOnly = sc === 'Read-only (another analyst)';
    const isResolved = sc === 'Resolved';
    const missing = sc === 'Missing evidence' && !s.missingFixed;
    const restricted = sc === 'Override not permitted';
    const noConfidence = sc === 'Confidence unavailable' || this.c.conf == null;
    const C = this.c, D = this.d, AMT = gbp(C.amt);
    const staleBlocking = s.stale;
    const isAccept = s.choice === 'accept';
    const isOverride = s.choice === 'override';
    const step = s.step;
    const interactive = !isLoading && !isReadOnly && !isResolved;
    const showForm = interactive && ['choose', 'confirm', 'submitting'].indexOf(step) >= 0;
    const showOutcome = interactive && !showForm;
    const submitting = step === 'submitting';
    const formLocked = step !== 'choose';
    const overrideBlocked = restricted || missing;
    const len = s.note.trim().length;
    const minLen = s.reason === 'other' ? 30 : 10;
    let noteError = '';
    if (s.showErrors && isOverride) {
      if (len === 0) noteError = 'Enter a note explaining why you’re overriding.';
      else if (len < minLen) noteError = s.reason === 'other' ? 'For “Other”, give at least 30 characters of specific detail.' : 'Your note must be at least 10 characters.';
    }
    if (len > 2000) noteError = 'Your note must be 2,000 characters or fewer.';
    const reasonError = (s.showErrors && isOverride && !s.reason) ? 'Choose an override reason.' : '';
    const overrideValid = !!s.reason && len >= minLen && len <= 2000;
    const reasonNames = { known: 'Known legitimate activity', verified: 'Verified customer confirmation', data: 'Incorrect source data', context: 'Contextual evidence not modelled', other: 'Other' };

    const rsAll = [
      { id: 'r1', kind: 'risk', title: 'Unusual amount', summary: 'This payment is 6.4 times the sender’s median outgoing payment over the previous 90 days.', observed: 'GBP 4,850.00', baseline: 'Median GBP 758.00 (90 days, 41 payments)', source: 'Transaction history service', at: '12 Dec 2026, 14:01:48 GMT' },
      { id: 'r2', kind: 'risk', title: 'New beneficiary', summary: 'Beneficiary added 18 minutes before payment initiation.', observed: 'Payee added 13:43:51 GMT', baseline: 'Not available', source: 'Payee management service', at: '12 Dec 2026, 13:43:51 GMT' },
      { id: 'r3', kind: 'risk', title: 'Payment velocity', summary: 'Four outgoing payments initiated within 12 minutes.', observed: '4 payments, 13:50–14:01 GMT', baseline: 'At most 2 payments in any hour (90 days)', source: 'Payments ledger', at: '12 Dec 2026, 14:01:48 GMT' },
      { id: 'r4', kind: 'mitigating', title: 'Strong authentication passed', summary: 'Sender approved the payment with biometrics on their registered device.', observed: 'Biometric approval, device registered March 2023', baseline: 'Not available', source: 'Authentication service', at: '12 Dec 2026, 14:01:40 GMT' }
      ,{ id: 'r6', kind: 'risk', title: 'Payee details changed', summary: 'The beneficiary’s account details were edited shortly before this payment.', observed: 'Sort code and account number changed 13:38 GMT', baseline: 'No changes in the previous 12 months', source: 'Payee management service', at: '12 Dec 2026, 13:38:12 GMT' },
      { id: 'r7', kind: 'risk', title: 'Crypto exchange', summary: 'The beneficiary is a cryptocurrency exchange the sender hasn’t paid before.', observed: 'Beneficiary category: crypto exchange', baseline: 'No crypto payments in 90 days', source: 'Beneficiary classification service', at: '12 Dec 2026, 14:00:55 GMT' }
    ];
    // The case's own reason ranks first; the canvas order is kept for the rest.
    rsAll[0] = Object.assign({}, rsAll[0], C.id === 'PAY-10482' ? {} : { summary: 'This payment is ' + D.multiple + ' times the sender’s median outgoing payment over the previous 90 days.', observed: AMT, baseline: 'Median ' + gbp(D.median) + ' (90 days)' });
    const lead = rsAll.find((r) => r.title === C.reason) || rsAll[0];
    const rs = [lead].concat(rsAll.filter((r) => r !== lead && (r.kind !== 'risk' || ['r1', 'r2', 'r3'].indexOf(r.id) >= 0)).slice(0, 3));
    rs.sort((a, b) => (a.kind === 'mitigating') - (b.kind === 'mitigating'));
    rs[0] = Object.assign({}, rs[0], { id: 'r1' }); rs.forEach((r, i) => { if (i && r.id === 'r1') r.id = lead.id; });
    if (missing) rs.splice(3, 0, { id: 'r5', kind: 'missing', title: 'Device and location check', summary: 'Required evidence could not be loaded, so it is not shown.', source: 'Device intelligence service' });
    const tags = { risk: ['Raises risk', 'warning'], mitigating: ['Lowers risk', 'success'], missing: ['Source unavailable', 'error'] };
    const reasons = rs.map((r, i) => {
      const open = !!s.open[r.id];
      return Object.assign({}, r, {
        rankLabel: '0' + (i + 1), tag: tags[r.kind][0], tone: tags[r.kind][1],
        expanded: open ? 'true' : 'false',
        chevronStyle: 'flex: none; margin-top: 2px; transition: transform 120ms; transform: rotate(' + (open ? 180 : 0) + 'deg)',
        showDetail: open && r.kind !== 'missing',
        showRetry: open && r.kind === 'missing',
        toggle: () => this.setState({ open: Object.assign({}, this.state.open, { [r.id]: !this.state.open[r.id] }) }),
        retry: () => this.later(() => this.setState({ missingFixed: true }), 900)
      });
    });

    const weeksAll = [['16 Jun', 540, 2], ['23 Jun', 700, 3], ['30 Jun', 610, 2], ['7 Jul', 880, 3], ['14 Jul', 590, 2], ['21 Jul', 760, 3], ['28 Jul', 1020, 4], ['4 Aug', 650, 2], ['11 Aug', 720, 3], ['18 Aug', 580, 2], ['25 Aug', 940, 3], ['1 Sep', 690, 3], ['8 Sep', 810, 3], ['15 Sep', 600, 2],
      ['22 Sep', 620, 2], ['29 Sep', 910, 3], ['6 Oct', 540, 2], ['13 Oct', 1180, 4], ['20 Oct', 760, 3], ['27 Oct', 830, 3], ['3 Nov', 690, 2], ['10 Nov', 1950, 5], ['17 Nov', 720, 3], ['24 Nov', 880, 3], ['1 Dec', 650, 2], ['This week', 5610, 3]];
    // Other cases: the same weekly shape, scaled to this sender's median, with this payment in the last week.
    if (this.c.id !== 'PAY-10482') { const k = this.d.median / 758; weeksAll.forEach((w, i) => { w[1] = i === weeksAll.length - 1 ? Math.round(760 * k + this.c.amt) : Math.round(w[1] * k); }); }
    const h = React.createElement;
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
          h('rect', { x: x, y: mt, width: bw, height: ph, style: { fill: 'color-mix(in srgb, var(--nok-color-text-secondary) ' + (on ? 18 : 10) + '%, transparent)' } }),
          h('path', { d: top(x, y, bw, Math.max(2, mt + ph - y)), style: { fill: o.color, opacity: o.hover >= 0 && !on ? 0.75 : 1 } }),
          (!o.showVal || o.showVal(i)) && h('text', { x: cx, y: y - 8, textAnchor: 'middle', style: Object.assign({ fill: 'var(--color-text-primary)', fontSize: 12, fontWeight: em ? 700 : 500, stroke: 'var(--fc-panel)', strokeWidth: 4, strokeLinejoin: 'round', paintOrder: 'stroke' }, txt) }, o.fmt(d[1])),
          h('text', { x: cx, y: mt + ph + 20, textAnchor: 'middle', style: Object.assign({ fill: em ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontSize: 12, fontWeight: em ? 600 : 400 }, txt) }, String(d[0]).split('\n').map((t, k) => h('tspan', { key: k, x: cx, dy: k ? 15 : 0 }, t)))));
      });
      if (o.ref) {
        g.push(h('line', { key: 'ref', x1: ml, x2: W - mr, y1: Y(o.ref.v), y2: Y(o.ref.v), style: { stroke: 'var(--color-text-secondary)', strokeWidth: 1, vectorEffect: 'non-scaling-stroke', strokeDasharray: '6 4', pointerEvents: 'none' } }));
        g.push(h('text', { key: 'reft', x: o.line ? ml + 4 : W - mr + 8, y: o.line ? Y(o.ref.v) - 6 : Y(o.ref.v) + 4, style: Object.assign({ fill: 'var(--color-text-secondary)', fontSize: 12, pointerEvents: 'none', stroke: 'var(--fc-panel)', strokeWidth: 4, strokeLinejoin: 'round', paintOrder: 'stroke' }, txt) }, o.ref.label));
      }
      if (o.line) {
        // Second series: a line on its own right-hand axis.
        const Ln = o.line, Y2 = (v) => mt + ph - Math.min(v, Ln.max) / Ln.max * ph, X = (i) => ml + slot * i + slot / 2;
        Ln.ticks.forEach((t) => g.push(h('text', { key: 'lt' + t, x: W - mr + 10, y: Y2(t) + 4, style: Object.assign({ fill: 'var(--color-text-secondary)', fontSize: 12 }, txt) }, String(t))));
        g.push(h('text', { key: 'lax', x: W - mr + 10, y: mt - 12, style: Object.assign({ fill: 'var(--color-text-secondary)', fontSize: 12 }, txt) }, Ln.axis));
        g.push(h('polyline', { key: 'ln', points: Ln.data.map((v, i) => X(i) + ',' + Y2(v)).join(' '), style: { fill: 'none', stroke: Ln.color, strokeWidth: 1, vectorEffect: 'non-scaling-stroke', strokeLinejoin: 'round', pointerEvents: 'none' } }));
        Ln.data.forEach((v, i) => g.push(h('circle', { key: 'lc' + i, cx: X(i), cy: Y2(v), r: o.hover === i ? 5 : 3.5, style: { fill: 'var(--fc-panel)', stroke: Ln.color, strokeWidth: 1, vectorEffect: 'non-scaling-stroke', pointerEvents: 'none' } })));
        g.push(h('g', { key: 'lgd', style: { pointerEvents: 'none' } },
          h('rect', { x: ml, y: H - 11, width: 10, height: 10, rx: 2, style: { fill: o.color } }),
          h('text', { x: ml + 16, y: H - 2, style: Object.assign({ fill: 'var(--color-text-primary)', fontSize: 12 }, txt) }, o.legend),
          h('line', { x1: ml + 118, x2: ml + 138, y1: H - 6, y2: H - 6, style: { stroke: Ln.color, strokeWidth: 1, vectorEffect: 'non-scaling-stroke' } }),
          h('circle', { cx: ml + 128, cy: H - 6, r: 3, style: { fill: 'var(--fc-panel)', stroke: Ln.color, strokeWidth: 1, vectorEffect: 'non-scaling-stroke' } }),
          h('text', { x: ml + 144, y: H - 2, style: Object.assign({ fill: 'var(--color-text-primary)', fontSize: 12 }, txt) }, Ln.legend)));
      }
      if (o.hover >= 0 && o.data[o.hover]) {
        const d = o.data[o.hover], t = o.tip(d), tw = t.length * 5.6 + 16, cx = ml + slot * o.hover + slot / 2;
        const tx = Math.max(4, Math.min(W - tw - 4, cx - tw / 2)), ty = Math.max(0, Y(d[1]) - 52);
        g.push(h('g', { key: 'tip', style: { pointerEvents: 'none' } },
          h('rect', { x: tx, y: ty, width: tw, height: 22, rx: 6, style: { fill: 'var(--color-text-primary)' } }),
          h('text', { x: tx + tw / 2, y: ty + 15, textAnchor: 'middle', style: Object.assign({ fill: 'var(--color-background)', fontSize: 12, fontWeight: 500 }, txt) }, t)));
      }
      return h('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', 'aria-label': o.aria, style: { display: 'block', overflow: 'visible' } }, g);
    };
    const kfmt = (v) => v >= 1000 ? (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k' : String(v);
    // Date range: a preset (last N weeks) or custom From/To dates. Weeks overlapping the range are shown.
    const MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
    const wkStart = (lbl) => lbl === 'This week' ? new Date(2026, 11, 8) : new Date(2026, MON[lbl.split(' ')[1]], Number(lbl.split(' ')[0]));
    const pad2 = (x) => String(x).padStart(2, '0');
    const isoD = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    const fromIso = (v) => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
    const dayFmt = (d) => d.getDate() + ' ' + Object.keys(MON)[d.getMonth()];
    const TODAY = new Date(2026, 11, 14), DMIN = isoD(wkStart(weeksAll[0][0])), DMAX = isoD(TODAY);
    const wkEnd = (lbl) => { const e = new Date(wkStart(lbl)); e.setDate(e.getDate() + 6); return e > TODAY ? TODAY : e; };
    const pickWeeks = (r) => { let idx = weeksAll.map((w, i) => i);
      if (r.from && r.to) { const f = fromIso(r.from), t = fromIso(r.to); idx = idx.filter((i) => wkStart(weeksAll[i][0]) <= t && wkEnd(weeksAll[i][0]) >= f); }
      else idx = idx.slice(-r.range);
      return idx.length ? idx : [weeksAll.length - 1]; };
    const rangeName = (r) => { const idx = pickWeeks(r); return dayFmt(r.from ? fromIso(r.from) : wkStart(weeksAll[idx[0]][0])) + ' – ' + dayFmt(r.to ? fromIso(r.to) : wkEnd(weeksAll[idx[idx.length - 1]][0])); };
    const cur = { range: s.cxRange, from: s.cxFrom || '', to: s.cxTo || '' }, sel = pickWeeks(cur);
    const nW = sel.length, isVal = true, weeks = sel.map((i) => [weeksAll[i][0], weeksAll[i][1]]), counts = sel.map((i) => weeksAll[i][2]);
    const thisIdx = weeks.findIndex((w) => w[0] === 'This week');
    const prior = weeks.filter((w) => w[0] !== 'This week').concat(weeks.length === 1 ? weeks : []).map((w) => w[1]).sort((x, y) => x - y), med = prior.length % 2 ? prior[(prior.length - 1) / 2] : (prior[prior.length / 2 - 1] + prior[prior.length / 2]) / 2;
    const thisW = weeks[weeks.length - 1][1], priorMax = Math.max(...prior), maxIdx = weeks.findIndex((w) => w[1] === priorMax);
    const topV = Math.max(...weeks.map((w) => w[1])), stepV = Math.pow(10, Math.floor(Math.log10(topV / 3 || 1))) * ([1, 2, 2.5, 5, 10].find((m) => m * Math.pow(10, Math.floor(Math.log10(topV / 3 || 1))) * 3 >= topV) || 10);
    const cxMax = isVal ? stepV * 3 : 6, cxTicks = isVal ? [0, stepV, stepV * 2, stepV * 3] : [0, 2, 4, 6];
    const unit = (v) => isVal ? 'GBP ' + v.toLocaleString('en-GB') : v + (v === 1 ? ' payment' : ' payments');
    const weeklyChart = barChart({ data: weeks.map((w, i) => { const [dd, mm] = w[0].split(' '); const prev = i ? weeks[i - 1][0].split(' ')[1] : ''; const last = w[0] === 'This week';
        return [last ? 'This\nweek' : nW > 12 ? (mm !== prev && i < weeks.length - 2 ? dd + '\n' + mm : '') : dd + (mm !== prev ? '\n' + mm : ''), w[1], w[0], counts[i]]; }),
      W: 600, H: 276, mb: 64, max: cxMax, ticks: cxTicks, fmt: isVal ? kfmt : (v) => String(v), showVal: (i) => i === thisIdx, // other weeks' values are in the hover tooltip; labels would collide with the line
      color: 'var(--color-primary)', emph: thisIdx, legend: 'Total value (GBP)',
      line: { data: counts, max: 6, ticks: [0, 2, 4, 6], color: 'var(--color-text-primary)', axis: 'Payments', legend: 'Number of payments' }, hover: s.hoverWeek, setHover: (i) => this.setState({ hoverWeek: i }),
      tip: (d) => (d[2] === 'This week' ? 'This week' : 'Week of ' + d[2]) + ': ' + unit(d[1]) + ' · ' + d[3] + (d[3] === 1 ? ' payment' : ' payments'), ref: { v: med, label: 'Median ' + (isVal ? kfmt(Math.round(med)) : med) },
      aria: 'Sender’s weekly outgoing totals as bars and number of payments as a line, ' + rangeName(cur) + '. Median of earlier weeks ' + unit(med) + '. This week ' + unit(thisW) + ' in ' + counts[counts.length - 1] + ' payments, including this payment.' });
    const cxVals = {
      cxTitle: 'Sender’s outgoing payments, weekly value and count',
      cxSub: thisIdx >= 0 ? 'This week includes this payment.' : '',
      cxFilterOpen: s.cxFpOpen ? 'true' : 'false',
      cxFilterLabel: rangeName(cur),
      cxShowing: 'Showing: last ' + nW + ' weeks',
      cxToggle: () => s.cxFpOpen ? this.setState({ cxFpOpen: false, cxMenu: null, cxDraft: null }) : this.setState({ cxFpOpen: true, cxMenu: null, cxDraft: null }),
      cxFp: (() => {
        if (!s.cxFpOpen) return null;
        const dr = s.cxDraft || { range: s.cxRange, custom: !!s.cxFrom, from: s.cxFrom || '', to: s.cxTo || '' };
        const setDr = (o, extra) => this.setState(Object.assign({ cxDraft: Object.assign({}, dr, o) }, extra || {}));
        const menu = (id) => () => this.setState({ cxMenu: s.cxMenu === id ? null : id });
        const close = () => this.setState({ cxFpOpen: false, cxMenu: null, cxDraft: null });
        const dirty = dr.custom || dr.range !== 12;
        const err = dr.custom && dr.from && dr.to && dr.from > dr.to ? 'The start date must be on or before the end date.' : '';
        const customOk = dr.custom && !!dr.from && !!dr.to && !err;
        const apply = () => { if (dr.custom && !customOk) return; this.setState(dr.custom ? { cxFrom: dr.from, cxTo: dr.to, cxFpOpen: false, cxMenu: null, cxDraft: null, hoverWeek: -1 } : { cxRange: dr.range, cxFrom: '', cxTo: '', cxFpOpen: false, cxMenu: null, cxDraft: null, hoverWeek: -1 }); };
        const csvOut = () => {
          const lines = [['Week starting', 'Total value GBP', 'Payments']].concat(weeks.map((w, i) => [w[0], w[1], counts[i]]));
          try { const blob = new Blob([lines.map((l) => l.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv' }); const el = document.createElement('a'); el.href = URL.createObjectURL(blob); el.download = 'sender-weekly-payments.csv'; el.click(); } catch (e) {}
        };
        return fpPanel({ title: 'Date range', theme: this.props.theme === 'Dark' ? 'dark' : 'light', onClose: close, fields: [
          { type: 'menu', id: 'cxp', label: 'Date range', value: dr.custom ? (customOk ? rangeName({ from: dr.from, to: dr.to }) : 'Custom range') : 'Last ' + dr.range + ' weeks', open: s.cxMenu === 'cxp', onToggle: menu('cxp'),
            chips: [4, 12, 26].map((n) => ({ label: 'Last ' + n + ' weeks', on: !dr.custom && dr.range === n, pick: () => setDr({ range: n, custom: false }, { cxMenu: null }) }))
              .concat([{ label: 'Custom range', on: dr.custom, pick: () => setDr({ custom: true, from: dr.from || isoD(wkStart(weeksAll[sel[0]][0])), to: dr.to || DMAX }) }]),
            custom: { on: dr.custom, type: 'date', min: DMIN, max: DMAX, fromLabel: 'From', toLabel: 'To', from: dr.from, to: dr.to,
              onFrom: (v) => setDr({ from: v }), onTo: (v) => setDr({ to: v }), error: err, canApply: customOk, apply } }
        ],
          left: dirty ? { label: 'Reset', onClick: () => setDr({ range: 12, custom: false, from: '', to: '' }, { cxMenu: null }) } : { label: 'Download report', onClick: csvOut },
          primary: { label: 'Show results', disabled: dr.custom && !customOk, onClick: apply } });
      })()
    };

    const history = [
      { time: '14:02', who: 'Risk service', text: 'Payment held. AI recommends keeping it held (assessment v2).' },
      { time: '14:05', who: 'Tomasz Nowak', text: 'Customer has a 2pm callback booked with branch. Worth checking before deciding.' },
      { time: '14:11', who: isReadOnly ? 'Tomasz Nowak' : 'You (Tomas Nunez)', text: 'Case claimed.' }
    ].concat(s.savedNotes).reverse();
    if (isResolved) history.unshift({ time: '14:19', who: 'Priya Shah', text: 'Decision: accepted AI recommendation. Payment remains held. Referral INV-55107 created.' });

    let outcomeTitle = '', outcomeBody = '', outcomeSteps = [], outcomeTone = 'info';
    const done = (label, detail) => ({ label, detail, state: 'Done', tone: 'success' });
    const wait = (label, detail) => ({ label, detail, state: 'Waiting', tone: 'warning' });
    const decided = done('Decision recorded', '14:24:03 GMT by you · DEC-30915');
    if (step === 'accepted') {
      outcomeTitle = 'Decision recorded. Payment remains held.'; outcomeBody = '';
      outcomeSteps = [decided, done('Payment status: Held', 'No funds moved'), s.referral === 'created' ? done('Investigation referral created', 'INV-55120 · 14:24:05 GMT') : wait('Investigation referral pending', 'Waiting for the investigations service')];
    }
    const cmd = done('Release command queued', 'CMD-7Q2K9 · 14:24:03 GMT');
    if (step === 'pending') { outcomeTitle = 'Override recorded. Release pending.'; outcomeBody = 'The payment is still held until the payment service confirms the release.'; outcomeTone = 'warning'; outcomeSteps = [decided, cmd, wait('Waiting for payment service', 'Checking every 3 seconds')]; }
    if (step === 'released') { outcomeTitle = 'Payment released at 14:24:09 GMT.'; outcomeBody = 'The payment service confirmed the release of ' + AMT + ' to account ending ' + C.acct + '.'; outcomeTone = 'success'; outcomeSteps = [decided, cmd, done('Payment released', 'Confirmed by payment service · FPS-0093KX')]; }
    if (step === 'failed') { outcomeTitle = 'Release failed. Payment remains held.'; outcomeBody = 'Your override is recorded, but the payment service rejected the release. Reference REL-7Q2K9.'; outcomeTone = 'error'; outcomeSteps = [decided, cmd, { label: 'Release failed', detail: 'Beneficiary bank unavailable · 14:24:11 GMT', state: 'Failed', tone: 'error' }]; }
    if (step === 'unknown') { outcomeTitle = 'Release status is being confirmed.'; outcomeBody = 'Do not submit another decision. We’re checking with the payment service using the original request.'; outcomeTone = 'warning'; outcomeSteps = [decided, cmd, wait('Status unknown', 'Reconciliation RCN-4410 · started 14:24:33 GMT')]; }
    if (step === 'referred') { outcomeTitle = 'Referred to supervisor. Payment remains held.'; outcomeBody = 'Your assignment has been released.'; outcomeSteps = [done('Escalation recorded', '14:24:03 GMT by you'), done('Payment status: Held', 'No funds moved')]; }

    let statusText = 'Held pending review', statusTone = 'warning';
    if (step === 'pending' || step === 'unknown') statusText = 'Release pending';
    if (step === 'released') { statusText = 'Released'; statusTone = 'success'; }
    if (isResolved || step === 'accepted') statusText = 'Held · referred';
    if (step === 'failed') { statusText = 'Held · release failed'; statusTone = 'error'; }
    if (step === 'referred') statusText = 'Held · escalated';

    const caseNoteLen = s.caseNote.trim().length;
    const F = NokGrid || {};

    const __r = {
      c: C, d: D, amt: AMT, amtShort: poundsShort(C.amt), medShort: poundsShort(D.median),
      relatedTitle: D.related.length ? (D.related.length + 1) + ' flagged payments from ' + (D.related.length + 1) + ' senders today.' : 'No other open cases pay this account.',
      relatedBody: D.related.length ? 'Payee names differ on each case. This pattern can point to a mule account.' : 'This beneficiary hasn’t appeared in any other held payment.',
      yes: true, three: 3,
      themeId: this.props.theme === 'Dark' ? 'dark' : 'light',
      navLinks: [{ label: 'Case review', href: '#/cases', icon: 'briefcase', current: true }, { label: 'Fraud patterns', href: '#/patterns', icon: 'shield' }, { label: 'Reports', href: '#', icon: 'chart' }],
      navUser: { name: 'Tomas Nunez', role: 'Operations analyst' },
      refreshBtn: F.Button ? h(F.Button, { variant: 'tertiary', size: 'sm', onClick: () => this.setState({ stale: false, refreshed: true, step: this.state.step === 'confirm' ? 'choose' : this.state.step }) }, 'Refresh evidence') : null,
      isLoading, notLoading: !isLoading, isReadOnly, isResolved,
      showStaleBanner: staleBlocking && interactive, showRefreshed: s.refreshed && !staleBlocking && showForm, staleBlocking,
      statusText, statusTone,
      ownerText: isReadOnly ? 'Tomasz Nowak' : (isResolved ? 'Priya Shah (resolved)' : (isLoading ? 'Loading…' : 'You')),
      caseVersion: s.refreshed ? '8' : '7',
      assessedAt: s.refreshed ? '14:21:12' : '14:02:07',
      destText: s.revealed ? 'Sort code ' + D.sortCode + ' · ' + D.fullAcct : 'Account ending ' + C.acct,
      revealed: s.revealed,
      revealLabel: s.revealed ? 'Hide account details' : 'Reveal full details (logged)',
      toggleReveal: () => this.setState({ revealed: !this.state.revealed }),
      hasConfidence: !noConfidence, noConfidence,
      helpOpen: s.helpOpen, helpExpanded: s.helpOpen ? 'true' : 'false',
      toggleHelp: () => this.setState({ helpOpen: !this.state.helpOpen }),
      reasons, history, weeklyChart, ...cxVals,
      weeklyAria: 'Weekly outgoing totals for the last 12 weeks range from GBP 540 to GBP 1,950, median GBP 785. This week is GBP 5,610 including this payment.',
      canNote: !isResolved,
      caseNote: s.caseNote,
      onCaseNote: (e) => this.setState({ caseNote: e.target.value, caseNoteErr: '' }),
      caseNoteError: s.caseNoteErr || undefined,
      noteSaving: s.noteSaving,
      saveNoteLabel: s.noteSaving ? 'Saving note…' : 'Save note',
      saveCaseNote: () => {
        if (caseNoteLen === 0) return this.setState({ caseNoteErr: 'Enter a note before saving.' });
        if (caseNoteLen > 2000) return this.setState({ caseNoteErr: 'Notes must be 2,000 characters or fewer.' });
        const text = this.state.caseNote.trim();
        this.setState({ noteSaving: true });
        this.later(() => this.setState({ noteSaving: false, caseNote: '', savedNotes: this.state.savedNotes.concat([{ time: '14:23', who: 'You (Tomas Nunez) · note saved', text }]) }), 800);
      },
      showForm, showOutcome, submitting, formLocked,
      isAccept, isOverride, hasChoice: !!s.choice,
      overrideInputDisabled: formLocked || overrideBlocked,
      pickAccept: () => this.setState({ choice: 'accept', showErrors: false }),
      pickOverride: () => { if (!overrideBlocked) this.setState({ choice: 'override' }); },
      overrideBlocked,
      blockedText: restricted ? AMT + ' is above your release limit of GBP 2,500.00. Refer this case to a supervisor if you think it should be released.' : 'Required evidence (device and location check) is missing, so release is blocked. Retry the source or refer to a supervisor.',
      showOverrideFields: isOverride,
      reason: s.reason,
      onReason: (e) => this.setState({ reason: e.target.value }),
      reasonError, reasonInvalid: reasonError ? 'true' : 'false',
      reasonText: reasonNames[s.reason] || 'Not available',
      note: s.note,
      onNote: (e) => this.setState({ note: e.target.value }),
      noteHelp: isOverride ? 'Explain what you checked. 10 to 2,000 characters.' : 'Optional. Anything investigators should know.',
      noteError: noteError || undefined,
      noteCount: String(len),
      showReviewBtn: step === 'choose',
      reviewDisabled: !s.choice,
      review: () => {
        if (isOverride && !overrideValid) return this.setState({ showErrors: true });
        this.setState({ step: 'confirm', showErrors: false });
      },
      showConfirm: step === 'confirm' || step === 'submitting',
      confirmTitle: isOverride ? 'Override the AI recommendation and release ' + AMT + ' to account ending ' + C.acct + '?' : 'Accept AI recommendation?',
      confirmBody: isOverride ? 'Release is subject to final system checks. You can’t undo this here.' : 'This payment will remain held and be referred for investigation.',
      confirmLabel: submitting ? 'Saving decision…' : (isOverride ? 'Confirm override and release' : 'Confirm and keep held'),
      confirm: () => {
        if (staleBlocking) return;
        this.setState({ step: 'submitting' });
        const ov = isOverride;
        this.later(() => {
          if (!ov) { this.setState({ step: 'accepted' }); this.later(() => this.setState({ referral: 'created' }), 2000); return; }
          this.setState({ step: 'pending' });
          const end = outcomePref === 'Fails' ? 'failed' : (outcomePref === 'Status unknown' ? 'unknown' : 'released');
          this.later(() => this.setState({ step: end }), 3000);
        }, 1200);
      },
      cancel: () => this.setState({ step: 'choose' }),
      refer: () => this.setState({ step: 'referred' }),
      outcomeTitle, outcomeBody, outcomeSteps, outcomeTone,
      canRetry: step === 'failed',
      retryRelease: () => { this.setState({ step: 'pending' }); this.later(() => this.setState({ step: 'released' }), 3000); },
      showReadOnlyPanel: isReadOnly || isResolved,
      readOnlyText: isReadOnly ? 'Tomasz Nowak is reviewing this case. You can still add a case note.' : 'This case is closed. The decision below is the operative record.'
    };
    return Object.assign(__r, { nkYes: true, nkNo: false, stReview: __r.reviewDisabled ? 'disabled' : 'default', stConfirm: __r.staleBlocking ? 'disabled' : 'default', stCancel: __r.submitting ? 'disabled' : 'default', stRefer: __r.formLocked ? 'disabled' : 'default',
      caseNoteHelp: __r.caseNoteError || 'Don’t include passwords or full card numbers.', caseNoteState: __r.caseNoteError ? 'error' : 'default',
      noteLabel: __r.isOverride ? 'Decision note (required)' : 'Decision note', noteCountLabel: __r.noteCount + ' / 2,000', noteHelpText: __r.noteError || __r.noteHelp, noteState: __r.formLocked ? 'disabled' : (__r.noteError ? 'error' : 'default'),
      accClass: 'rc' + (__r.isAccept ? ' on' : '') + (__r.formLocked ? ' off' : ''), ovrClass: 'rc' + (__r.isOverride ? ' on' : '') + (__r.overrideInputDisabled ? ' off' : ''),
      accState: __r.formLocked ? 'disabled' : 'default', ovrState: __r.overrideInputDisabled ? 'disabled' : 'default',
      onReasonV: (v) => this.setState({ reason: v }), reasonSlot: __r.reasonError ? 'error' : 'none' });
  }
}

export default class Review extends ReviewLogic {
  static defaultProps = {"theme":"Light","scenario":"Live case","releaseOutcome":"Succeeds","start":""};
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
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="Inbox" label="Case review" href="#/cases" state="active" ariaCurrent="page" />
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="ShieldAlert" label="Fraud patterns" href="#/patterns" />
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
        <main className="motion-rise-in fc-main" style={{"display":"block"}}>
          {" "}
          <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)","padding":"0 0 var(--space-lg)","borderBottom":"var(--fc-hairline) solid var(--color-border-subtle)","marginBottom":"var(--space-lg)"}}>
            {" "}
            <a href="#/cases" className="body-sm" style={{"textDecoration":"none","display":"inline-flex","gap":"var(--space-xs)","alignItems":"center","alignSelf":"flex-start"}}>
              {" "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              {" Back to queue "}
            </a>
            {" "}
            <div className="fc-ph">
              {" "}
              <h1 className="fc-ph-title">
                {"Payment review "}
                <span className="fc-count">
                  {v.c.id}
                </span>
              </h1>
              {" "}
              <p className="fc-ph-sub">
                {v.amt + " to " + v.c.payee}
              </p>
              {" "}
            </div>
            {" "}
            <div style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-sm) var(--space-sm)","alignItems":"center"}}>
              {" "}
              <NokGrid.Badge variant={v.statusTone} appearance="tinted" label={v.statusText} />
              {" "}
              <span className="body-sm" style={{"color":"var(--color-text-secondary)"}}>
                {"Reviewer: "}{v.ownerText}{" · Due 16:00 GMT"}
              </span>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {v.isLoading ? (
            <>
              {" "}
              <div role="status" style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-lg)","alignItems":"flex-start"}}>
                {" "}
                <div style={{"flex":"2 1 560px","minWidth":"0","display":"flex","flexDirection":"column","gap":"var(--space-lg)"}}>
                  {" "}
                  <div style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)","display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
                    <div className="sk" style={{"width":"30%","height":"16px"}} />
                    <div className="sk" style={{"width":"60%","height":"32px"}} />
                    <div className="sk" style={{"width":"90%","height":"16px"}} />
                  </div>
                  {" "}
                  <div style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)","display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
                    <div className="sk" style={{"width":"40%","height":"20px"}} />
                    <div className="sk" style={{"height":"64px"}} />
                    <div className="sk" style={{"height":"64px"}} />
                    <div className="sk" style={{"height":"64px"}} />
                  </div>
                  {" "}
                </div>
                {" "}
                <div style={{"flex":"1 1 340px","minWidth":"0","background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)","display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
                  {" "}
                  <div className="sk" style={{"width":"50%","height":"20px"}} />
                  <div className="sk" style={{"height":"72px"}} />
                  <div className="sk" style={{"height":"72px"}} />
                  {" "}
                  <p className="body-sm" style={{"margin":"0","color":"var(--color-text-secondary)"}}>
                    {"Loading case… Decisions appear once the payment, assessment and permissions have loaded."}
                  </p>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </>
          ) : null}
          {" "}
          {v.notLoading ? (
            <>
              {" "}
              <div className="fc-alerts" style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                {" "}
                {v.showStaleBanner ? (
                  <>
                    {" "}
                    <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)","alignItems":"flex-start"}}>
                      <NokGrid.Alert className="nk-fill" variant="warning" title="This payment changed. Refresh and review before deciding." description="A new AI assessment arrived at 14:21 GMT. Confirmation is turned off until you refresh the evidence." />
                      <div>
                        {v.refreshBtn}
                      </div>
                    </div>
                    {" "}
                  </>
                ) : null}
                {" "}
                {v.showRefreshed ? (
                  <>
                    {" "}
                    <NokGrid.Alert className="nk-fill" variant="info" title="Evidence refreshed to assessment v3 (14:21 GMT)." description="Review the changes, then confirm your decision again." />
                    {" "}
                  </>
                ) : null}
                {" "}
                {v.isReadOnly ? (
                  <>
                    {" "}
                    <NokGrid.Alert className="nk-fill" variant="info" title="This case is being reviewed by Tomasz Nowak." description="You can read everything and add a case note, but you can’t decide while they hold the case. Their claim expires at 14:29 GMT if they stop working on it." />
                    {" "}
                  </>
                ) : null}
                {" "}
                {v.isResolved ? (
                  <>
                    {" "}
                    <NokGrid.Alert className="nk-fill" variant="info" title="Resolved by Priya Shah at 14:19 GMT: AI recommendation accepted." description="This is a read-only record. The payment remains held and has been referred for investigation." />
                    {" "}
                  </>
                ) : null}
                {" "}
              </div>
              {" "}
              <div style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-lg)","alignItems":"flex-start"}}>
                {" "}
                <div style={{"flex":"2 1 560px","minWidth":"0","display":"flex","flexDirection":"column","gap":"var(--space-lg)"}}>
                  {" "}
                  <section aria-labelledby="pay-h" style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)"}}>
                    {" "}
                    <h2 id="pay-h" className="heading-3" style={{"margin":"0 0 var(--space-md)"}}>
                      {"Payment"}
                    </h2>
                    {" "}
                    <dl className="fc-g3" style={{"margin":"0","display":"grid","gridTemplateColumns":"repeat(3, minmax(0, 1fr))","gap":"var(--space-md) var(--space-lg)"}}>
                      {" "}
                      <div>
                        <dt className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Sender"}
                        </dt>
                        <dd style={{"margin":"0"}}>
                          {v.c.sender}
                        </dd>
                        <dd className="body-sm" style={{"margin":"0","color":"var(--color-text-secondary)"}}>
                          {"Current account ending " + v.c.senderAcct}
                        </dd>
                      </div>
                      {" "}
                      <div>
                        <dt className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Beneficiary"}
                        </dt>
                        <dd style={{"margin":"0"}}>
                          {v.c.payee}
                        </dd>
                        {" "}
                        <dd className="code" style={{"margin":"0","color":"var(--color-text-secondary)"}}>
                          {v.destText}
                        </dd>
                        {" "}
                        <dd style={{"margin":"0"}}>
                          <button type="button" onClick={v.toggleReveal} className="body-sm" style={{"border":"0","background":"none","padding":"0","minHeight":"24px","color":"var(--color-text-primary)","textDecoration":"underline","cursor":"pointer"}}>
                            {v.revealLabel}
                          </button>
                        </dd>
                        {" "}
                      </div>
                      {" "}
                      <div>
                        <dt className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Rail"}
                        </dt>
                        <dd style={{"margin":"0"}}>
                          {"Faster Payments"}
                        </dd>
                        <dd className="body-sm" style={{"margin":"0","color":"var(--color-text-secondary)"}}>
                          {"Created 14:01:48 GMT"}
                        </dd>
                      </div>
                      {" "}
                      <div>
                        <dt className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Reference"}
                        </dt>
                        <dd style={{"margin":"0"}}>
                          {v.d.reference}
                        </dd>
                      </div>
                      {" "}
                      <div>
                        <dt className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Case"}
                        </dt>
                        <dd className="code" style={{"margin":"0"}}>
                          {v.d.caseRef + " · v"}{v.caseVersion}
                        </dd>
                      </div>
                      {" "}
                      <div>
                        <dt className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Balance after"}
                        </dt>
                        <dd style={{"margin":"0"}}>
                          {"GBP " + v.d.balanceAfter.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
                        </dd>
                      </div>
                      {" "}
                    </dl>
                    {" "}
                    {v.revealed ? (
                      <>
                        <p className="body-sm" style={{"margin":"var(--space-sm) 0 0","color":"var(--color-text-secondary)"}}>
                          {"Reveal logged to audit history at 14:23 GMT."}
                        </p>
                      </>
                    ) : null}
                    {" "}
                  </section>
                  {" "}
                  <section aria-labelledby="ai-h" style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)"}}>
                    {" "}
                    <div style={{"display":"flex","flexWrap":"wrap","alignItems":"baseline","justifyContent":"space-between","gap":"var(--space-sm) var(--space-md)","marginBottom":"var(--space-md)"}}>
                      {" "}
                      <h2 id="ai-h" className="heading-3" style={{"margin":"0"}}>
                        {"AI assessment"}
                      </h2>
                      {" "}
                      <span className="code" style={{"color":"var(--color-text-secondary)"}}>
                        {"risk-model v4.3 · assessed "}{v.assessedAt}{" GMT · EV-88213"}
                      </span>
                      {" "}
                    </div>
                    {" "}
                    <div className="fc-g2" style={{"display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"var(--space-md)"}}>
                      {" "}
                      <div style={{"background":"var(--color-surface-secondary)","borderRadius":"var(--radius-md)","padding":"var(--space-md)"}}>
                        {" "}
                        <div className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                          {"Recommendation"}
                        </div>
                        {" "}
                        <div className="body-strong" style={{"marginTop":"var(--space-xs)","fontSize":"var(--text-body)"}}>
                          {"Keep payment held for investigation"}
                        </div>
                        {" "}
                        <div className="body-sm" style={{"color":"var(--color-text-secondary)","marginTop":"var(--space-sm)"}}>
                          {"Risk score " + v.d.riskScore + " out of 1,000"}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div style={{"background":"var(--color-surface-secondary)","borderRadius":"var(--radius-md)","padding":"var(--space-md)"}}>
                        {" "}
                        <div style={{"display":"flex","justifyContent":"space-between","gap":"var(--space-sm)","alignItems":"baseline"}}>
                          {" "}
                          <span className="eyebrow" style={{"color":"var(--color-text-secondary)"}}>
                            {"AI confidence"}
                          </span>
                          {" "}
                          <button type="button" aria-expanded={v.helpExpanded} aria-controls="conf-help" onClick={v.toggleHelp} className="body-sm" style={{"border":"0","background":"none","padding":"0","minHeight":"24px","margin":"-14px 0","color":"var(--color-text-primary)","textDecoration":"underline","cursor":"pointer"}}>
                            {"What this means"}
                          </button>
                          {" "}
                        </div>
                        {" "}
                        {v.hasConfidence ? (
                          <>
                            {" "}
                            <div style={{"display":"flex","alignItems":"baseline","gap":"var(--space-sm)","marginTop":"var(--space-xs)","lineHeight":"1.2"}}>
                              <span className="stat" style={{"lineHeight":"1.2"}}>
                                {v.c.conf + "%"}
                              </span>
                              <span className="body-strong">
                                {v.d.confWord}
                              </span>
                            </div>
                            {" "}
                            <div className="body-sm" style={{"color":"var(--color-text-secondary)","marginTop":"var(--space-sm)"}}>
                              {"Method v2.1 · calibration validated 3 Nov 2026"}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {v.noConfidence ? (
                          <>
                            {" "}
                            <div className="heading-2" style={{"marginTop":"var(--space-xs)"}}>
                              {"Unavailable"}
                            </div>
                            {" "}
                            <div className="body-sm" style={{"marginTop":"var(--space-xs)"}}>
                              {"The model owner hasn’t published a validated confidence method for v4.3. Review the evidence and follow degraded-mode policy."}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {v.helpOpen ? (
                          <>
                            {" "}
                            <p id="conf-help" className="body-sm" style={{"margin":"var(--space-sm) 0 0"}}>
                              {"Confidence in the hold recommendation, according to the model’s documented method. It is not a guarantee of fraud and not a probability that this payment is fraudulent."}
                            </p>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                  <section aria-labelledby="rs-h" style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)"}}>
                    {" "}
                    <h2 id="rs-h" className="heading-3" style={{"margin":"0"}}>
                      {"Why the AI flagged it"}
                    </h2>
                    {" "}
                    <p className="body-sm" style={{"margin":"var(--space-xs) 0 var(--space-md)","color":"var(--color-text-secondary)"}}>
                      {"Rank shows importance to the model, not a percentage contribution."}
                    </p>
                    {" "}
                    <ol style={{"listStyle":"none","margin":"0","padding":"0","borderTop":"var(--fc-hairline) solid var(--color-border-subtle)"}}>
                      {" "}
                      {(v.reasons || []).map((r: any, r_i: number) => (
                        <React.Fragment key={r_i}>
                          {" "}
                          <li style={{"borderBottom":"var(--fc-hairline) solid var(--color-border-subtle)"}}>
                            {" "}
                            <h3 style={{"margin":"0","fontSize":"var(--text-body)"}}>
                              {" "}
                              <button type="button" aria-expanded={r.expanded} onClick={r.toggle} style={{"width":"100%","display":"flex","gap":"var(--space-sm)","alignItems":"flex-start","textAlign":"left","padding":"var(--space-sm) 0","border":"0","background":"none","cursor":"pointer","color":"var(--color-text-primary)","minHeight":"36px","font":"inherit"}}>
                                {" "}
                                <span className="code" style={{"flex":"none","width":"24px","color":"var(--color-text-secondary)"}}>
                                  {r.rankLabel}
                                </span>
                                {" "}
                                <span style={{"flex":"1","minWidth":"0","display":"flex","flexDirection":"column","gap":"2px"}}>
                                  {" "}
                                  <span style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-xs) var(--space-sm)","alignItems":"center"}}>
                                    <span className="body-strong">
                                      {r.title}
                                    </span>
                                    {" "}
                                    <NokGrid.Badge variant={r.tone} appearance="tinted" label={r.tag} />
                                    {" "}
                                  </span>
                                  {" "}
                                  <span className="body-sm" style={{"color":"var(--color-text-secondary)"}}>
                                    {r.summary}
                                  </span>
                                  {" "}
                                </span>
                                {" "}
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={sx(r.chevronStyle)} aria-hidden="true">
                                  <path d="M6 9l6 6 6-6" />
                                </svg>
                                {" "}
                              </button>
                              {" "}
                            </h3>
                            {" "}
                            {r.showDetail ? (
                              <>
                                {" "}
                                <dl className="body-sm" style={{"margin":"0","padding":"0 0 var(--space-md) var(--space-lg)","display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"var(--space-sm) var(--space-lg)"}}>
                                  {" "}
                                  <div>
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Observed"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {r.observed}
                                    </dd>
                                  </div>
                                  {" "}
                                  <div>
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Baseline"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {r.baseline}
                                    </dd>
                                  </div>
                                  {" "}
                                  <div>
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Source"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {r.source}
                                    </dd>
                                  </div>
                                  {" "}
                                  <div>
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Observed at"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {r.at}
                                    </dd>
                                  </div>
                                  {" "}
                                </dl>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            {r.showRetry ? (
                              <>
                                {" "}
                                <div className="body-sm" style={{"padding":"0 0 var(--space-md) var(--space-lg)","display":"flex","flexWrap":"wrap","gap":"var(--space-sm) var(--space-md)","alignItems":"center"}}>
                                  {" "}
                                  <span>
                                    {"Device intelligence timed out at 14:02:09 GMT. Release stays blocked until this loads."}
                                  </span>
                                  {" "}
                                  <NokGrid.Button variant="tertiary" size="sm" onClick={r.retry}>
                                    {"Retry source"}
                                  </NokGrid.Button>
                                  {" "}
                                </div>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                          </li>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                    </ol>
                    {" "}
                  </section>
                  {" "}
                  <section aria-labelledby="cx-h" style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)"}}>
                    {" "}
                    <div style={{"display":"flex","flexWrap":"wrap","alignItems":"baseline","justifyContent":"space-between","gap":"var(--space-sm) var(--space-md)"}}>
                      {" "}
                      <h2 id="cx-h" className="heading-3" style={{"margin":"0"}}>
                        {"Case context"}
                      </h2>
                      {" "}
                    </div>
                    {" "}
                    {" "}
                    <div className="kpis kpis-row" role="group" aria-label="Case metrics" style={{"marginBottom":"var(--space-lg)"}}>
                      {" "}
                      <NokGrid.Kpi size="md" value={v.amtShort} label="This payment" title={"This payment: " + v.amtShort} />
                      {" "}
                      <NokGrid.Kpi size="md" value={v.medShort} label="90-day median" title={"Sender’s median payment over 90 days: " + v.medShort} />
                      {" "}
                      <NokGrid.Kpi size="md" value={v.d.multiple + "×"} label="Times usual" title={v.d.multiple + " times larger than usual"} />
                      {" "}
                      <NokGrid.Kpi size="md" value={String(v.d.related.length + 1)} label={"Cases to …" + v.c.acct} title={"Open cases to account ending " + v.c.acct + ": " + (v.d.related.length + 1)} />
                      {" "}
                    </div>
                    {" "}
                    <div style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-lg)"}}>
                      {" "}
                      <figure style={{"flex":"1 1 100%","minWidth":"0","margin":"0","display":"grid","gridTemplateColumns":"minmax(0, 1fr) auto","columnGap":"var(--space-md)","alignItems":"start"}}>
                        {" "}
                        <figcaption className="body-strong" style={{"gridColumn":"1","gridRow":"1","marginBottom":"var(--space-xs)"}}>
                          {v.cxTitle}
                        </figcaption>
                        {" "}
                        <div className="body-sm" style={{"gridColumn":"1","gridRow":"2","color":"var(--color-text-secondary)"}}>
                          {v.cxSub}
                        </div>
                        {" "}
                        <div style={{"gridColumn":"2","gridRow":"1 / span 2","display":"flex","alignItems":"center","justifyContent":"flex-end","position":"relative"}}>
                          {" "}
                          <button type="button" className="fp-tbtn" aria-label={"Date range: " + v.cxFilterLabel} aria-expanded={v.cxFilterOpen} aria-haspopup="dialog" onClick={v.cxToggle}>
                            {" "}
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="4" width="18" height="18" rx="2" />
                              <path d="M16 2v4M8 2v4M3 10h18" />
                            </svg>
                            {" "}{v.cxFilterLabel}{" "}
                          </button>
                          {" "}
{v.cxFp}{" "}
                        </div>
                        {" "}
                        <div className="fc-chart-scroll" style={{"gridColumn":"1 / -1","gridRow":"3","position":"relative","marginTop":"var(--space-md)"}}>
                          {v.weeklyChart}
                        </div>
                        {" "}
                      </figure>
                      {" "}
                      <div style={{"flex":"2 1 260px","minWidth":"0","display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                        {" "}
                        <div className="body-strong">
                          {"Account ending " + v.c.acct + " in other open cases"}
                        </div>
                        {" "}
                        <div className="cx-fill">
                          <NokGrid.Alert className="nk-fill" variant={v.d.related.length ? "warning" : "info"} title={v.relatedTitle} description={v.relatedBody} />
                        </div>
                        {" "}
                        <ul className="body-sm" style={{"listStyle":"none","margin":"0","padding":"0","borderTop":"var(--fc-hairline) solid var(--color-border-subtle)"}}>
                          {" "}
                          {v.d.related.map((r: any) => (
                            <li key={r.id} style={{"display":"flex","justifyContent":"space-between","gap":"var(--space-sm)","padding":"var(--space-sm) 0","borderBottom":"var(--fc-hairline) solid var(--color-border-subtle)"}}>
                              <span>
                                <a className="code" href={"#/review?case=" + r.id}>{r.id}</a>
                                {" paid as “" + r.payee + "”"}
                              </span>
                              <span>{"GBP " + r.amt.toLocaleString("en-GB", { minimumFractionDigits: 2 })}</span>
                            </li>
                          ))}
                        </ul>
                        {" "}
                        <dl className="body-sm" style={{"margin":"0","display":"grid","gridTemplateColumns":"repeat(2, minmax(0, 1fr))","gap":"var(--space-sm) var(--space-md)"}}>
                          {" "}
                          <div>
                            <dt style={{"color":"var(--color-text-secondary)"}}>
                              {"Customer since"}
                            </dt>
                            <dd style={{"margin":"0"}}>
                              {"2014"}
                            </dd>
                          </div>
                          {" "}
                          <div>
                            <dt style={{"color":"var(--color-text-secondary)"}}>
                              {"Previous flags"}
                            </dt>
                            <dd style={{"margin":"0"}}>
                              {"None in 24 months"}
                            </dd>
                          </div>
                          {" "}
                        </dl>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                </div>
                {" "}
                <aside aria-label="Decision, notes and history" style={{"flex":"1 1 340px","minWidth":"0","display":"flex","flexDirection":"column","gap":"var(--space-lg)"}}>
                  {" "}
                  <section style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)","boxShadow":"var(--shadow-md)"}}>
                    {" "}
                    <span className="eyebrow" style={{"color":"var(--color-text-primary)"}}>
                      {"Decision"}
                    </span>
                    {" "}
                    <h2 id="dec-h" className="heading-3" style={{"margin":"var(--space-xs) 0 var(--space-sm)"}}>
                      {"Your decision"}
                    </h2>
                    {" "}
                    {v.showForm ? (
                      <>
                        {" "}
                        {" "}
                        <fieldset style={{"border":"0","margin":"0 0 var(--space-md)","padding":"0","display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                          {" "}
                          <legend style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden","clip":"rect(0 0 0 0)"}}>
                            {"Decision"}
                          </legend>
                          {" "}
                          <div className={v.accClass}>
                            <NokGrid.Radio name="decision" value="accept" label="Accept AI recommendation" helperText="Payment stays held and is referred for investigation." checked={v.isAccept} state={v.accState} onChange={v.pickAccept} />
                          </div>
                          {" "}
                          <div className={v.ovrClass}>
                            <NokGrid.Radio name="decision" value="override" label="Override and release" helperText={"Releases " + v.amt + "."} checked={v.isOverride} state={v.ovrState} onChange={v.pickOverride} ariaDescribedby="ovr-block" />
                          </div>
                          {" "}
                        </fieldset>
                        {" "}
                        {v.overrideBlocked ? (
                          <>
                            {" "}
                            <div id="ovr-block" style={{"marginBottom":"var(--space-md)"}}>
                              {" "}
                              <NokGrid.Alert className="nk-fill" variant="info" title="Override isn’t available." description={v.blockedText} />
                              {" "}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {v.showOverrideFields ? (
                          <>
                            {" "}
                            <div style={{"marginBottom":"var(--space-md)"}}>
                              {" "}
                              <NokGrid.Select label="Override reason" required={v.nkYes} placeholder="Choose a reason" value={v.reason} onValueChange={v.onReasonV} disabled={v.formLocked} belowSlot={v.reasonSlot} errorText={v.reasonError} style={{"width":"100%"}}>
                                {" "}
                                <NokGrid.Option label="Known legitimate activity" value="known" />
                                {" "}
                                <NokGrid.Option label="Verified customer confirmation" value="verified" />
                                {" "}
                                <NokGrid.Option label="Incorrect source data" value="data" />
                                {" "}
                                <NokGrid.Option label="Contextual evidence not modelled" value="context" />
                                {" "}
                                <NokGrid.Option label="Other (explain in note)" value="other" />
                                {" "}
                              </NokGrid.Select>
                              {" "}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {v.hasChoice ? (
                          <>
                            {" "}
                            <div style={{"marginBottom":"var(--space-md)"}}>
                              {" "}
                              <NokGrid.TextArea leadingLabel={v.noteLabel} trailingLabel={v.noteCountLabel} helperText={v.noteHelpText} state={v.noteState} value={v.note} onChange={v.onNote} />
                              {" "}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {v.showReviewBtn ? (
                          <>
                            {" "}
                            <NokGrid.Button variant="primary" size="sm" onClick={v.review} state={v.stReview} style={{"width":"100%"}}>
                              {"Review decision"}
                            </NokGrid.Button>
                            {" "}
                            {v.staleBlocking ? (
                              <>
                                <p className="body-sm" style={{"margin":"var(--space-sm) 0 0","color":"var(--color-text-primary)"}}>
                                  {"Refresh the evidence before you confirm."}
                                </p>
                              </>
                            ) : null}
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        {v.showConfirm ? (
                          <>
                            {" "}
                            <div id="confirm-box" tabIndex="-1" aria-labelledby="confirm-t" style={{"border":"var(--fc-ring-width) solid var(--color-primary)","borderRadius":"var(--radius-md)","padding":"var(--space-md)","display":"flex","flexDirection":"column","gap":"var(--space-sm)","background":"var(--color-background)"}}>
                              {" "}
                              <div id="confirm-t" className="body-strong" style={{"fontSize":"var(--text-body)"}}>
                                {v.confirmTitle}
                              </div>
                              {" "}
                              <div className="body-sm">
                                {v.confirmBody}
                              </div>
                              {" "}
                              {v.isOverride ? (
                                <>
                                  {" "}
                                  <dl className="body-sm" style={{"margin":"0","display":"grid","gridTemplateColumns":"96px minmax(0, 1fr)","gap":"var(--space-xs) var(--space-sm)"}}>
                                    {" "}
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Payment"}
                                    </dt>
                                    <dd className="code" style={{"margin":"0"}}>
                                      {v.c.id}
                                    </dd>
                                    {" "}
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Amount"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {v.amt}
                                    </dd>
                                    {" "}
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"To"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {"Account ending " + v.c.acct}
                                    </dd>
                                    {" "}
                                    <dt style={{"color":"var(--color-text-secondary)"}}>
                                      {"Reason"}
                                    </dt>
                                    <dd style={{"margin":"0"}}>
                                      {v.reasonText}
                                    </dd>
                                    {" "}
                                  </dl>
                                  {" "}
                                </>
                              ) : null}
                              {" "}
                              <div style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-sm)"}}>
                                {" "}
                                <NokGrid.Button variant="primary" size="sm" onClick={v.confirm} state={v.stConfirm}>
                                  {v.confirmLabel}
                                </NokGrid.Button>
                                {" "}
                                <NokGrid.Button variant="tertiary" size="sm" onClick={v.cancel} state={v.stCancel}>
                                  {"Cancel"}
                                </NokGrid.Button>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                        <div style={{"borderTop":"var(--fc-hairline) solid var(--color-border-subtle)","marginTop":"var(--space-lg)","paddingTop":"var(--space-md)","display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                          {" "}
                          <NokGrid.Button variant="tertiary" size="sm" onClick={v.refer} state={v.stRefer} style={{"width":"100%"}}>
                            {"Refer to supervisor"}
                          </NokGrid.Button>
                          {" "}
                          <span className="body-sm" style={{"color":"var(--color-text-secondary)"}}>
                            {"Decisions can’t be undone."}
                          </span>
                          {" "}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    {v.showOutcome ? (
                      <>
                        {" "}
                        <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
                          {" "}
                          <NokGrid.Alert className="nk-fill" variant={v.outcomeTone} title={v.outcomeTitle} description={v.outcomeBody} />
                          {" "}
                          <ol className="body-sm" style={{"listStyle":"none","margin":"0","padding":"0","display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                            {" "}
                            {(v.outcomeSteps || []).map((s: any, s_i: number) => (
                              <React.Fragment key={s_i}>
                                {" "}
                                <li style={{"display":"flex","gap":"var(--space-sm)","alignItems":"flex-start"}}>
                                  {" "}
                                  <NokGrid.Badge variant={s.tone} appearance="tinted" label={s.state} />
                                  {" "}
                                  <span>
                                    <span style={{"display":"block","fontWeight":"600"}}>
                                      {s.label}
                                    </span>
                                    <span style={{"display":"block","color":"var(--color-text-secondary)"}}>
                                      {s.detail}
                                    </span>
                                  </span>
                                  {" "}
                                </li>
                                {" "}
                              </React.Fragment>
                            ))}
                            {" "}
                          </ol>
                          {" "}
                          {v.canRetry ? (
                            <>
                              {" "}
                              <NokGrid.Button variant="tertiary" size="sm" onClick={v.retryRelease} style={{"width":"100%"}}>
                                {"Retry release (same command)"}
                              </NokGrid.Button>
                              {" "}
                            </>
                          ) : null}
                          {" "}
                          <div style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-sm)","borderTop":"var(--fc-hairline) solid var(--color-border-subtle)","paddingTop":"var(--space-md)"}}>
                            {" "}
                            <a href="#/cases" className="fc-btn fc-btn-primary fc-btn-md">
                              {"Next case"}
                            </a>
                            {" "}
                            <a href="#/cases" className="fc-btn fc-btn-secondary fc-btn-md">
                              {"Back to queue"}
                            </a>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    {v.showReadOnlyPanel ? (
                      <>
                        {" "}
                        <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)"}}>
                          {" "}
                          <p className="body-sm" style={{"margin":"0","color":"var(--color-text-secondary)"}}>
                            {v.readOnlyText}
                          </p>
                          {" "}
                          {v.isResolved ? (
                            <>
                              {" "}
                              <dl className="body-sm" style={{"margin":"0","display":"grid","gridTemplateColumns":"96px minmax(0, 1fr)","gap":"var(--space-xs) var(--space-sm)","background":"var(--color-surface-secondary)","borderRadius":"var(--radius-md)","padding":"var(--space-sm)"}}>
                                {" "}
                                <dt style={{"color":"var(--color-text-secondary)"}}>
                                  {"Decision"}
                                </dt>
                                <dd style={{"margin":"0","fontWeight":"600"}}>
                                  {"Accepted AI recommendation"}
                                </dd>
                                {" "}
                                <dt style={{"color":"var(--color-text-secondary)"}}>
                                  {"By"}
                                </dt>
                                <dd style={{"margin":"0"}}>
                                  {"Priya Shah, 14:19:32 GMT"}
                                </dd>
                                {" "}
                                <dt style={{"color":"var(--color-text-secondary)"}}>
                                  {"Payment"}
                                </dt>
                                <dd style={{"margin":"0"}}>
                                  {"Held"}
                                </dd>
                                {" "}
                                <dt style={{"color":"var(--color-text-secondary)"}}>
                                  {"Referral"}
                                </dt>
                                <dd style={{"margin":"0"}}>
                                  {"Created · INV-55107"}
                                </dd>
                                {" "}
                                <dt style={{"color":"var(--color-text-secondary)"}}>
                                  {"Evidence"}
                                </dt>
                                <dd style={{"margin":"0"}}>
                                  {"Assessment v2 · EV-88213"}
                                </dd>
                                {" "}
                              </dl>
                              {" "}
                            </>
                          ) : null}
                          {" "}
                          <a href="#/cases" className="fc-btn fc-btn-secondary fc-btn-md">
                            {"Back to queue"}
                          </a>
                          {" "}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                  </section>
                  {" "}
                  <section aria-labelledby="nt-h" style={{"background":"var(--fc-panel)","border":"var(--fc-hairline) solid var(--color-border-subtle)","borderRadius":"var(--radius-md)","padding":"var(--space-lg)"}}>
                    {" "}
                    <h2 id="nt-h" className="heading-3" style={{"margin":"0 0 var(--space-md)"}}>
                      {"Notes and history"}
                    </h2>
                    {" "}
                    {v.canNote ? (
                      <>
                        {" "}
                        <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)","marginBottom":"var(--space-lg)"}}>
                          {" "}
                          <NokGrid.TextArea leadingLabel="Case note" helperText={v.caseNoteHelp} state={v.caseNoteState} value={v.caseNote} onChange={v.onCaseNote} />
                          {" "}
                          <div>
                            <NokGrid.Button variant="tertiary" size="sm" onClick={v.saveCaseNote}>
                              {v.saveNoteLabel}
                            </NokGrid.Button>
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    <ol style={{"listStyle":"none","margin":"0","padding":"0"}}>
                      {" "}
                      {(v.history || []).map((h: any, h_i: number) => (
                        <React.Fragment key={h_i}>
                          {" "}
                          <li style={{"display":"grid","gridTemplateColumns":"64px minmax(0, 1fr)","gap":"var(--space-sm)","padding":"var(--space-sm) 0","borderTop":"var(--fc-hairline) solid var(--color-border-subtle)"}}>
                            {" "}
                            <span className="code" style={{"color":"var(--color-text-secondary)"}}>
                              {h.time}{" GMT"}
                            </span>
                            {" "}
                            <div>
                              <div className="body-sm" style={{"fontWeight":"600"}}>
                                {h.who}
                              </div>
                              <div style={{"whiteSpace":"pre-wrap","overflowWrap":"anywhere"}}>
                                {h.text}
                              </div>
                            </div>
                            {" "}
                          </li>
                          {" "}
                        </React.Fragment>
                      ))}
                      {" "}
                    </ol>
                    {" "}
                  </section>
                  {" "}
                </aside>
                {" "}
              </div>
              {" "}
            </>
          ) : null}
          {" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
