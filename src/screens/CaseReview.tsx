// @ts-nocheck
// Generated from the Fraud Chek design canvas (Queue.dc.html). Logic is kept as designed;
// the markup was converted from the canvas template to JSX.
import React from 'react';
import ReactDOM from 'react-dom';
import { NokGrid } from '../nokgrid';
import { sx } from '../lib/sx';

const css = "body{margin:0}\na{color:var(--color-text-primary)}\nbutton:focus-visible,a:focus-visible,input:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.pnl{background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);border-radius:var(--radius-md);box-shadow:var(--shadow-sm)}\n.stat-btn{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:var(--space-sm);padding:var(--space-lg) var(--space-md);cursor:pointer;border-radius:var(--radius-sm);transition:background-color var(--duration-fast) var(--ease-standard)}\n.stat-btn:hover{background:var(--color-surface-secondary)}\n.stat-btn:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:-2px}\n.stat-btn[aria-pressed=\"true\"]{background:var(--fc-primary-soft)}\n.tool{display:inline-flex;align-items:center;gap:var(--space-sm);min-height:44px;padding:0 var(--space-md);border-radius:var(--radius-full);border:0;background:var(--color-surface-secondary);color:var(--color-text-primary);font:inherit;font-size:var(--text-small);cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard),transform var(--duration-fast) var(--ease-standard)}\n.tool:hover{background:var(--color-muted)}\n.tool:active{transform:scale(0.97)}\n.tool[aria-expanded=\"true\"],.tool[aria-pressed=\"true\"]{background:var(--color-primary);color:var(--color-primary-foreground)}\n.search{display:flex;align-items:center;gap:var(--space-sm);min-height:44px;width:300px;padding:0 var(--space-md);border-radius:var(--radius-full);background:var(--color-surface-secondary);color:var(--color-text-secondary);box-sizing:border-box}\n.search:focus-within{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.search input{all:unset;flex:1;min-width:0;font-size:var(--text-small);color:var(--color-text-primary)}\n.search input::placeholder{color:var(--color-text-secondary)}\n.q{border-collapse:collapse;width:100%;table-layout:fixed}\n.q th,.q td{box-sizing:border-box;text-align:left;vertical-align:top;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:var(--space-md) var(--space-sm);border-bottom:var(--fc-hairline) solid var(--color-border-subtle);font-size:var(--text-small);line-height:var(--leading-small)}\n.q thead th{font-size:var(--text-small);font-weight:600;color:var(--color-text-primary);vertical-align:middle;white-space:nowrap}\n.q tbody tr{transition:background-color var(--duration-fast) var(--ease-standard)}\n.q tbody tr:hover{background:var(--color-surface-secondary)}\n.q tbody tr[data-sel=\"true\"]{background:var(--fc-primary-soft)}\n.q .sub{display:block;overflow:hidden;text-overflow:ellipsis;color:var(--color-text-secondary);font-size:0.75rem}\n.q .case{font-weight:500;text-decoration:none;white-space:nowrap}\n.q .case:hover{text-decoration:underline;text-decoration-color:var(--color-primary);text-underline-offset:3px}\n.chk{width:20px;height:20px;margin:0;accent-color:var(--color-primary);cursor:pointer}\n.chk-cell{width:44px}\n.chk-hit{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:calc(var(--space-md) * -0.75) auto 0;cursor:pointer}\n.q td.mcell{overflow:visible}\n.q td.wrap{white-space:normal}\n.sortb{all:unset;display:inline-flex;align-items:center;gap:var(--space-xs);min-height:44px;cursor:pointer;border-radius:var(--radius-sm)}\n.sortb:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary)}\n.risk{width:40px;height:6px;border-radius:var(--radius-full);background:var(--color-muted);overflow:hidden;margin-top:var(--space-sm)}\n.pill{display:inline-block;max-width:100%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;vertical-align:top;margin-top:calc(var(--space-xs) * -1);padding:var(--space-xs) var(--space-sm);border-radius:var(--radius-full);font-size:var(--text-small);white-space:nowrap}\n.pat{all:unset;box-sizing:border-box;display:flex;gap:var(--space-sm);align-items:flex-start;width:100%;padding:var(--space-md);border-radius:var(--radius-md);background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);cursor:pointer;transition:transform var(--duration-fast) var(--ease-standard),box-shadow var(--duration-fast) var(--ease-standard)}\n.pat:hover{transform:translateY(-2px);box-shadow:var(--shadow-md)}\n.pat:active{transform:scale(0.98)}\n.pat:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.count{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 var(--space-xs);border-radius:var(--radius-full);background:var(--color-muted);color:var(--color-muted-foreground);font-size:0.6875rem;font-weight:600;vertical-align:middle}\n.sk{background:var(--color-muted);border-radius:var(--radius-sm);height:14px;animation:pulse var(--duration-slower) var(--ease-standard) infinite alternate}\n.lgd{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:var(--space-xs);min-height:44px;padding:0 var(--space-sm);border-radius:var(--radius-full);font-size:var(--text-small);color:var(--color-text-primary);cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard)}\n.lgd:hover{background:var(--color-surface-secondary)}\n.lgd[aria-pressed=\"true\"]{background:var(--color-muted);font-weight:600}\n.lgd:focus-visible,.bub:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.bub{cursor:pointer;transition:opacity var(--duration-fast) var(--ease-standard)}\n.tip{position:absolute;z-index:5;pointer-events:none;transform:translate(-50%,calc(-100% - var(--space-sm)));padding:var(--space-xs) var(--space-sm);border-radius:var(--radius-sm);background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border);box-shadow:var(--shadow-md);font-size:var(--text-small);line-height:var(--leading-small);width:max-content;max-width:200px;white-space:normal;color:var(--color-text-primary)}\n[data-theme]{--fc-s1:var(--color-info);--fc-s2:var(--color-success);--fc-s3:var(--color-warning)}\n[data-theme=\"dark\"]{--fc-s3:color-mix(in oklab,var(--color-warning) 88%,black)}\n.tbar{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-sm);padding:var(--space-sm)}\n.vr{width:1px;align-self:stretch;margin:var(--space-xs) 0;background:var(--color-border-subtle)}\n.act{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:var(--space-sm);min-height:44px;padding:0 var(--space-sm);border-radius:var(--radius-sm);font-size:var(--text-small);color:var(--color-text-primary);cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard)}\n.act:hover{background:var(--color-surface-secondary)}\n.act:focus-visible,.chip:focus-visible,.kebab:focus-visible,.mi:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.chip{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:var(--space-xs);min-height:36px;padding:0 var(--space-sm) 0 var(--space-md);border-radius:var(--radius-full);background:var(--color-muted);color:var(--color-text-primary);font-size:var(--text-small);font-weight:500;cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard)}\n.chip:hover{background:var(--color-border)}\n.q .kebab{display:flex;margin:calc(var(--space-md) * -0.75) auto 0}\n.kebab{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin:calc(var(--space-sm) * -1) 0;border-radius:var(--radius-sm);color:var(--color-text-primary);cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard)}\n.kebab:hover,.kebab[aria-expanded=\"true\"]{background:var(--color-surface-secondary)}\n.kebab:disabled{opacity:.4;cursor:not-allowed}\n.menu{position:absolute;right:calc(100% - var(--space-xs));top:var(--space-xs);z-index:20;min-width:240px;display:flex;flex-direction:column;padding:var(--space-xs);border-radius:var(--radius-md);background:var(--fc-panel);border:var(--fc-hairline) solid var(--color-border-subtle);box-shadow:var(--shadow-lg)}\n.mi{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:var(--space-sm);min-height:44px;padding:0 var(--space-md);border-radius:var(--radius-sm);font-size:var(--text-body);color:var(--color-text-primary);cursor:pointer;white-space:nowrap}\n.mi:hover{background:var(--color-surface-secondary)}\n.mi:disabled{color:var(--color-text-secondary);cursor:not-allowed}\n.tfoot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-sm);padding:var(--space-sm)}\n.toast{position:fixed;left:50%;bottom:var(--space-lg);transform:translateX(-50%);z-index:30;padding:var(--space-sm) var(--space-md);border-radius:var(--radius-full);background:var(--fc-panel);color:var(--color-text-primary);border:var(--fc-hairline) solid var(--color-border);font-size:var(--text-small);font-weight:500;box-shadow:var(--shadow-lg)}\n@media (prefers-reduced-motion: reduce){.pat:hover{transform:none}}\n@media (max-width: 1440px){.toprow,.pgrid{grid-template-columns:minmax(0,1fr) !important}}";

class CaseReviewLogic extends React.Component<any, any> {
  constructor(props) { super(props); this.state = { filters: [], amt: { min: '', max: '' }, fpOpen: false, fpMenu: null, fpSec: { reason: true, risk: true, status: true }, draft: null, query: '', sortKey: 'due', sortDir: 1, sel: {}, filterOpen: false, claimed: {}, retried: false, menu: null, page: 0, toast: '', acct: null, hover: null, focus: null };
    try { const f = JSON.parse(window.sessionStorage.getItem('fc.queueFocus') || 'null'); if (f && Array.isArray(f.ids)) { this.state.focus = f; window.sessionStorage.removeItem('fc.queueFocus'); } } catch (e) {} }
  componentDidMount() { if (this.state.focus) { setTimeout(() => { const el = document.getElementById('cases-h'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 300); } }
  say(msg) { this.setState({ toast: msg }); clearTimeout(this._t); this._t = setTimeout(() => this.setState({ toast: '' }), 2600); }
  componentWillUnmount() { clearTimeout(this._t); }
  renderVals() {
    const h = React.createElement, F = NokGrid || {};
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
                    NK.Button ? h(NK.Button, { variant: 'primary', size: 'md', state: f.custom.canApply ? 'default' : 'disabled', onClick: f.custom.apply }, 'Apply') : null)) : null) : null));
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
          NK.Button ? h(NK.Button, { variant: 'primary', size: 'lg', state: o.primary.disabled ? 'disabled' : 'default', onClick: o.primary.onClick, style: { flex: 1 } }, o.primary.label) : null));
      const layer = h('div', { className: 'fp-layer', 'data-theme': o.theme, ref: lockRef, onMouseDown: (e) => { if (e.target === e.currentTarget) o.onClose(); }, onKeyDown: (e) => { if (e.key === 'Escape') { e.stopPropagation(); o.onClose(); } } }, panel);
      const RD = ReactDOM;
      return RD && RD.createPortal && typeof document !== 'undefined' ? h(React.Fragment, null, RD.createPortal(layer, document.body)) : layer;
    };
    const st = this.props.state || 'Ready';
    const loading = st === 'Loading', failed = st === 'Couldn’t load' && !this.state.retried, none = st === 'No cases';
    const base = [
      ['PAY-10459', 'Arbour Lettings Ltd', '5186', 50000, 'Arbour Properties Mgt', '4352', 'Payment velocity', 50, 64, '14:38', 22, null],
      ['PAY-10471', 'Halden Freight plc', '2290', 43546, 'Kestrel Imports Ltd', '0937', 'New beneficiary', 75, 74, '14:45', 29, 'Tomasz Nowak'],
      ['PAY-10466', 'R. Adeyemi', '7731', 640, 'M. Ferreira', '4821', 'New beneficiary', 25, 69, '15:05', 49, null],
      ['PAY-10474', 'Coastline Dental', '3307', 8120, 'Brightwave Supplies', '6610', 'Payee details changed', 58, 71, '15:12', 56, null],
      ['PAY-10477', 'S. Patel', '1044', 1200, 'J. Okoro', '4821', 'Payee details changed', 68, null, '15:20', 64, null],
      ['PAY-10479', 'G. Whitman', '8812', 2950, 'Northern Crypto Ltd', '1186', 'Crypto exchange', 92, 81, '15:31', 75, 'Tomasz Nowak'],
      ['PAY-10450', 'L. Moreau', '6620', 25546, 'Coinflow Exchange', '7720', 'Crypto exchange', 100, 62, '15:40', 84, 'You', true],
      ['PAY-10481', 'Henry Ashford', '4561', 3400, 'Dockside Motors', '2209', 'Payment velocity', 44, 58, '15:48', 92, null],
      ['PAY-10482', 'Daniel Whitmore', '4417', 4850, 'Northgate Trade Supplies', '4821', 'Unusual amount', 82, 87, '16:00', 104, null],
      ['PAY-10485', 'Chloe Sinclair', '9034', 760, 'Seaside Lettings', '5521', 'New beneficiary', 31, 66, '16:15', 119, null],
      ['PAY-10486', 'Marina Bay Cafe', '2718', 12900, 'Harbour View Foods', '8840', 'Unusual amount', 63, 77, '16:30', 134, null],
      ['PAY-10488', 'E. Rivers', '6403', 1990, 'Lakeside Pier Ltd', '3391', 'Payment velocity', 39, 55, '16:45', 149, null]
    ].map(([id, sender, senderAcct, amt, payee, acct, reason, risk, conf, due, mins, by, pending]) => {
      const href = id === 'PAY-10471' ? '#/review?scenario=Read-only%20(another%20analyst)' : id === 'PAY-10477' ? '#/review?scenario=Confidence%20unavailable' : id === 'PAY-10450' ? '#/review?start=pending' : '#/review';
      return { id, sender, senderAcct, amt, amount: '£' + amt.toLocaleString('en-GB', { minimumFractionDigits: 2 }), payee, acct, reason, risk, conf, due: due + ' GMT', mins, by, pending: !!pending, href, big: amt > 5000, pattern: acct === '4821' };
    });
    const all = none ? [] : base.map((c) => Object.assign({}, c, this.state.claimed[c.id] ? { by: 'You' } : {}));
    const gbpN = (v) => '£' + Number(v).toLocaleString('en-GB');
    const rangeOk = (r) => (c) => (r.min === '' || c.amt >= Number(r.min)) && (r.max === '' || c.amt <= Number(r.max));
    const rangeName = (r) => r.min !== '' && r.max !== '' ? gbpN(r.min) + ' to ' + gbpN(r.max) : r.min !== '' ? gbpN(r.min) + ' or more' : r.max !== '' ? 'Up to ' + gbpN(r.max) : 'Custom amount';
    // filter groups: options in one group widen (OR), groups narrow each other (AND)
    const GROUPS = {
      due: [['soon', 'Due in 30 mins', (c) => c.mins <= 30], ['hour', 'Due in 1 hour', (c) => c.mins <= 60], ['later', 'Due later today', (c) => c.mins > 60]],
      amount: [['small', 'Under £1,000', (c) => c.amt < 1000], ['mid', '£1,000 to £5,000', (c) => c.amt >= 1000 && c.amt <= 5000], ['big', 'Over £5,000', (c) => c.big], ['range', rangeName(this.state.amt), rangeOk(this.state.amt)]],
      reason: [['nb', 'New beneficiary', (c) => c.reason === 'New beneficiary'], ['ua', 'Unusual amount', (c) => c.reason === 'Unusual amount'], ['velocity', 'Payment velocity', (c) => c.reason === 'Payment velocity'], ['pd', 'Payee details changed', (c) => c.reason === 'Payee details changed'], ['crypto', 'Crypto exchange', (c) => c.reason === 'Crypto exchange']],
      risk: [['highrisk', 'High (70% or more)', (c) => c.risk >= 70], ['medrisk', 'Medium (40 to 69%)', (c) => c.risk >= 40 && c.risk < 70], ['lowrisk', 'Low (under 40%)', (c) => c.risk < 40]],
      status: [['unclaimed', 'Unclaimed', (c) => !c.by], ['mine', 'Claimed by you', (c) => c.by === 'You'], ['others', 'Claimed by others', (c) => !!c.by && c.by !== 'You'], ['pending', 'Release pending', (c) => c.pending]],
      pattern: [['pattern', 'Account ending 4821', (c) => c.pattern]]
    };
    const tests = {}, names = {}, groupOf = {};
    Object.keys(GROUPS).forEach((g) => GROUPS[g].forEach(([id, label, t]) => { tests[id] = t; names[id] = label; groupOf[id] = g; }));
    const passes = (ids, r) => (c) => Object.keys(GROUPS).every((g) => { const on = ids.filter((id) => groupOf[id] === g); return !on.length || on.some((id) => (id === 'range' ? rangeOk(r) : tests[id])(c)); });
    const active = this.state.filters;
    const q = this.state.query.trim().toLowerCase();
    const match = (c) => !q || [c.id, c.sender, c.senderAcct, c.payee, c.acct, c.reason].join(' ').toLowerCase().includes(q);
    const acctOk = (c) => (!this.state.acct || c.acct === this.state.acct) && (!this.state.focus || this.state.focus.ids.includes(c.id));
    let list = all.filter(passes(active, this.state.amt)).filter(match).filter(acctOk);
    const k = this.state.sortKey, d = this.state.sortDir;
    const val = { due: (c) => c.mins, sender: (c) => c.sender, amount: (c) => c.amt, id: (c) => c.id, risk: (c) => c.risk };
    list.sort((a, b) => { const x = val[k](a), y = val[k](b); return d * (typeof x === 'string' ? x.localeCompare(y) : x - y); });

    const PAGE = 8, total = list.length, pages = Math.max(1, Math.ceil(total / PAGE)), page = Math.min(this.state.page, pages - 1);
    const pageRows = list.slice(page * PAGE, page * PAGE + PAGE);
    const tint = (v, p) => 'background: color-mix(in srgb, var(' + v + ') ' + (p || 18) + '%, transparent); color: var(--color-text-primary)';
    const reasonVar = { 'Payment velocity': '--color-info', 'New beneficiary': '--color-primary', 'Payee details changed': '--color-warning', 'Crypto exchange': '--color-error', 'Unusual amount': '--color-accent' };
    const riskVar = (r) => r >= 90 ? '--color-error' : r >= 70 ? '--color-primary' : r >= 40 ? '--color-warning' : '--color-success';
    const riskWord = (r) => r >= 90 ? 'very high' : r >= 70 ? 'high' : r >= 40 ? 'medium' : 'low';
    const claim = (ids) => { const c = Object.assign({}, this.state.claimed); let n = 0; ids.forEach((id) => { const r = all.find((b) => b.id === id); if (r && !r.by) { c[id] = true; n++; } }); this.setState({ claimed: c, sel: {}, menu: null }); this.say(n ? (n === 1 ? ids[0] + ' is now yours.' : n + ' cases are now yours.') : 'Those cases are already claimed.'); };
    const csv = (rows, name) => {
      const lines = [['Case', 'Sender', 'Amount GBP', 'Beneficiary', 'Account', 'Reason', 'Risk %', 'Due', 'Status']].concat(rows.map((c) => [c.id, c.sender, c.amt, c.payee, '…' + c.acct, c.reason, c.risk, c.due, c.by || 'Unclaimed']));
      try { const blob = new Blob([lines.map((l) => l.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); } catch (e) {}
      this.say(rows.length + (rows.length === 1 ? ' case' : ' cases') + ' saved to ' + name + '.');
    };
    const rows = loading || failed ? [] : pageRows.map((c) => {
      const status = c.pending ? 'Release pending' : c.by ? (c.by === 'You' ? 'Claimed by you' : c.by) : 'Unclaimed';
      const pv = c.pending ? '--color-info' : c.by ? '--color-success' : '--color-warning';
      const open = this.state.menu === c.id;
      return Object.assign({}, c, {
        checked: !!this.state.sel[c.id], sel: this.state.sel[c.id] ? 'true' : 'false',
        toggle: () => this.setState({ sel: Object.assign({}, this.state.sel, { [c.id]: !this.state.sel[c.id] }) }),
        selLabel: 'Select ' + c.id,
        dueIn: 'in ' + (c.mins >= 60 ? Math.floor(c.mins / 60) + 'h ' + (c.mins % 60) + 'm' : c.mins + ' min'),
        dueStyle: c.mins <= 30 ? 'color: var(--color-text-primary); font-weight: 600' : '',
        reasonStyle: tint(reasonVar[c.reason] || '--color-muted', 20),
        riskStyle: 'width: ' + c.risk + '%; height: 100%; border-radius: var(--radius-full); background: var(' + riskVar(c.risk) + ')',
        riskText: c.risk + '%', riskLabel: 'Risk ' + c.risk + '%, ' + riskWord(c.risk),
        status, pillStyle: tint(pv),
        menuOpen: open, menuLabel: 'Actions for ' + c.id,
        openMenu: () => this.setState({ menu: open ? null : c.id }),
        claimDisabled: !!c.by, claimText: c.by ? (c.by === 'You' ? 'Already yours' : 'Claimed by ' + c.by) : 'Claim case',
        claim: () => claim([c.id]),
        related: () => { this.setState({ acct: c.acct, menu: null, page: 0 }); },
        copy: () => { try { navigator.clipboard.writeText(c.id); } catch (e) {} this.setState({ menu: null }); this.say(c.id + ' copied.'); }
      });
    });
    const selIds = Object.keys(this.state.sel).filter((x) => this.state.sel[x]);
    const shownIds = rows.map((r) => r.id);
    const allChecked = shownIds.length > 0 && shownIds.every((id) => this.state.sel[id]);
    const single = { due: true, amount: true };
    const toggleF = (id) => { const s = active.includes(id) ? active.filter((x) => x !== id) : active.filter((x) => !single[groupOf[id]] || groupOf[x] !== groupOf[id]).concat([id]); this.setState({ filters: s, page: 0 }); };

    const n = (f) => String(f ? all.filter(tests[f]).length : all.length);
    const statDefs = [[null, 'Open cases'], ['unclaimed', 'Unclaimed cases'], ['soon', 'Due in 30 mins'], ['pending', 'Released, waiting for confirmation']];
    const stats = statDefs.map(([id, label], i) => ({
      value: loading ? '–' : n(id), label, pressed: id && active.includes(id) ? 'true' : 'false',
      pick: () => id ? toggleF(id) : this.setState({ filters: [], query: '', acct: null, focus: null, page: 0 }),
      wrap: i ? 'border-left: var(--fc-hairline) solid var(--color-border-subtle); padding-left: var(--space-sm)' : ''
    }));
    const filters = Object.keys(names).map((id) => ({ label: names[id] + ' (' + all.filter(tests[id]).length + ')', pressed: active.includes(id) ? 'true' : 'false', pick: () => toggleF(id) }));
    const chips = active.map((id) => ({ label: names[id], aria: 'Remove filter: ' + names[id], remove: () => toggleF(id) }));
    if (this.state.focus) chips.push({ label: this.state.focus.label + ' (' + this.state.focus.ids.length + (this.state.focus.ids.length === 1 ? ' case)' : ' cases)'), aria: 'Remove filter: ' + this.state.focus.label, remove: () => this.setState({ focus: null, page: 0 }) });
    if (this.state.acct) chips.push({ label: 'Beneficiary …' + this.state.acct, aria: 'Remove filter: beneficiary ending ' + this.state.acct, remove: () => this.setState({ acct: null }) });
    if (q) chips.push({ label: 'Search: “' + this.state.query.trim() + '”', aria: 'Clear search', remove: () => this.setState({ query: '' }) });

    const sortIcon = h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M8 9l4-4 4 4' }), h('path', { d: 'M8 15l4 4 4-4' }));
    const heads = [['id', 'Case no.', 'width: 100px'], ['sender', 'Sender', 'width: 144px'], ['amount', 'Amount', 'width: 100px; text-align: right'], [null, 'Beneficiary', 'width: 152px'], [null, 'Reason', 'width: 172px'], ['risk', 'Risk', 'width: 84px'], ['due', 'Due', 'width: 108px'], [null, 'Status', 'width: 136px']].map(([key, label, style]) => ({
      label, style: style || '', sortable: !!key, plain: !key, icon: sortIcon,
      aria: key && k === key ? (d > 0 ? 'ascending' : 'descending') : 'none',
      sort: () => this.setState(k === key ? { sortDir: -d } : { sortKey: key, sortDir: 1 })
    }));

    const withConf = all.filter((c) => c.conf != null);
    const avg = withConf.length ? Math.round(withConf.reduce((s, c) => s + c.conf, 0) / withConf.length) : null;
    const T = 40, on = avg == null ? 0 : Math.round(avg / 100 * T);
    const ticks = [];
    for (let i = 0; i < T; i++) {
      const a = Math.PI - (i / (T - 1)) * Math.PI, cx = 110, cy = 112, r1 = 84, r2 = i % 5 === 0 ? 104 : 98;
      ticks.push(h('line', { key: i, x1: cx + r1 * Math.cos(a), y1: cy - r1 * Math.sin(a), x2: cx + r2 * Math.cos(a), y2: cy - r2 * Math.sin(a), style: { stroke: i < on ? 'var(--color-info)' : 'var(--color-border)', strokeWidth: 2, strokeLinecap: 'round' } }));
    }
    const gauge = h('svg', { width: 220, height: 130, viewBox: '0 0 220 130', role: 'img', 'aria-label': avg == null ? 'AI confidence unavailable' : 'Average AI confidence ' + avg + ' percent' }, ticks);
    const missing = all.length - withConf.length;


    // pattern bubbles: one bubble per pattern. Size = open cases that match it, across = average risk, up = money at stake
    const groups = [
      { id: 'pattern', label: 'Possible mule account', v: '--fc-s1', test: (c) => c.pattern },
      { id: 'crypto', label: 'Crypto payees', v: '--fc-s3', test: (c) => c.reason === 'Crypto exchange' },
      { id: 'velocity', label: 'Signal check', v: '--fc-s2', test: (c) => c.reason === 'Payment velocity' }
    ];
    const named = groups.slice(), inAny = (c) => named.some((gr) => gr.test(c));
    const stats2 = groups.map((gr) => {
      const cs = all.filter(gr.test), n2 = cs.length;
      return Object.assign({}, gr, { n: n2, total: cs.reduce((t, c) => t + c.amt, 0), risk: n2 ? Math.round(cs.reduce((t, c) => t + c.risk, 0) / n2) : 0, high: cs.filter((c) => c.risk >= 70).length });
    });
    const W = 900, H = 360, ml = 64, mr = 24, mt = 24, mb = 40, pw = W - ml - mr, ph = H - mt - mb;
    const YMAX = 80000;
    const X = (v) => ml + v / 100 * pw, Y = (v) => mt + ph - Math.min(v, YMAX) / YMAX * ph;
    const R = (n) => n ? 10 + Math.sqrt(n) * 22 : 0;
    const gbp = (v) => '£' + (v >= 1000 ? Math.round(v / 1000) + 'k' : v);
    const hov = this.state.hover && stats2.find((x) => x.label === this.state.hover);
    const g = [];
    [0, 25, 50, 75, 100].forEach((t) => {
      g.push(h('line', { key: 'gx' + t, x1: X(t), x2: X(t), y1: mt, y2: mt + ph, style: { stroke: 'var(--color-border-subtle)', strokeDasharray: '3 3' } }));
      g.push(h('text', { key: 'tx' + t, x: X(t), y: H - 18, textAnchor: 'middle', style: { fill: 'var(--color-text-secondary)', fontSize: 'var(--text-small)' } }, t));
    });
    [0, 20000, 40000, 60000, 80000].forEach((t) => {
      g.push(h('line', { key: 'gy' + t, x1: ml, x2: ml + pw, y1: Y(t), y2: Y(t), style: { stroke: 'var(--color-border-subtle)', strokeDasharray: '3 3' } }));
      g.push(h('text', { key: 'ty' + t, x: ml - 8, y: Y(t) + 4, textAnchor: 'end', style: { fill: 'var(--color-text-secondary)', fontSize: 'var(--text-small)' } }, gbp(t)));
    });
    g.push(h('line', { key: 'ref', x1: X(70), x2: X(70), y1: mt, y2: mt + ph, style: { stroke: 'var(--color-text-secondary)', strokeWidth: 1.5, strokeDasharray: '5 4' } }));
    g.push(h('text', { key: 'refl', x: X(70) + 6, y: mt + 12, style: { fill: 'var(--color-text-secondary)', fontSize: 'var(--text-small)' } }, 'High risk (70%+)'));
    g.push(h('text', { key: 'xl', x: ml + pw, y: H - 2, textAnchor: 'end', style: { fill: 'var(--color-text-secondary)', fontSize: 'var(--text-small)' } }, 'Average risk %'));
    g.push(h('text', { key: 'yl', x: 0, y: 0, transform: 'translate(14 ' + (mt + ph / 2) + ') rotate(-90)', textAnchor: 'middle', style: { fill: 'var(--color-text-secondary)', fontSize: 'var(--text-small)' } }, 'Money at stake'));
    const focusSer = active.find((f) => ['pattern', 'velocity', 'crypto'].includes(f));
    stats2.slice().sort((a2, b2) => b2.n - a2.n).forEach((gr) => {
      if (!gr.n) return;
      const cx = X(gr.risk), cy = Y(gr.total), r = R(gr.n), dim = focusSer && gr.id !== focusSer;
      // label goes right unless it would run off the plot or into another bubble
      const LW = 170, hits = (x0, x1) => x1 > W - 4 || x0 < 4 || stats2.some((o) => o !== gr && o.n && X(o.risk) + R(o.n) > x0 && X(o.risk) - R(o.n) < x1 && Math.abs(Y(o.total) - cy) < R(o.n) + 20);
      const right = !hits(cx + r + 8, cx + r + 8 + LW), lx = right ? cx + r + 8 : cx - r - 8, anchor = right ? 'start' : 'end';
      const lab = gr.label + ': ' + gr.n + ' open ' + (gr.n === 1 ? 'case' : 'cases') + ', ' + gbp(gr.total) + ' at stake, average risk ' + gr.risk + '%';
      const pick = () => gr.id ? this.setState({ filters: [gr.id], acct: null, focus: null, query: '', page: 0 }) : this.setState({ filters: [], page: 0 });
      g.push(h('g', { key: gr.label, className: 'bub', tabIndex: 0, role: 'button', 'aria-label': lab + '. Show in the table.', style: { opacity: dim ? 0.3 : 1 },
        onMouseEnter: () => this.setState({ hover: gr.label }), onMouseLeave: () => this.setState({ hover: null }),
        onFocus: () => this.setState({ hover: gr.label }), onBlur: () => this.setState({ hover: null }),
        onClick: pick, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } } },
        h('circle', { cx, cy, r, style: { fill: 'color-mix(in srgb, var(' + gr.v + ') 30%, transparent)', stroke: 'var(' + gr.v + ')', strokeWidth: this.state.hover === gr.label ? 3 : 1.5 } }),
        h('text', { x: cx, y: cy + 9, textAnchor: 'middle', style: { fill: 'var(--color-text-primary)', fontSize: 'var(--text-h3)', fontWeight: 600 } }, gr.n),
        h('text', { x: lx, y: cy - 2, textAnchor: anchor, style: { fill: 'var(--color-text-primary)', fontSize: 'var(--text-small)', fontWeight: 600 } }, gr.label),
        h('text', { x: lx, y: cy + 16, textAnchor: anchor, style: { fill: 'var(--color-text-secondary)', fontSize: 'var(--text-small)' } }, gr.n + (gr.n === 1 ? ' case · ' : ' cases · ') + gbp(gr.total))));
    });
    const bubble = h('svg', { width: '100%', viewBox: '0 0 ' + W + ' ' + H, style: { display: 'block', overflow: 'visible' }, role: 'group', 'aria-label': 'Open cases by pattern' }, g);
    const legend = stats2.map((gr) => ({ label: gr.label + ' (' + gr.n + ')', pressed: gr.id && active.includes(gr.id) ? 'true' : 'false',
      pick: () => gr.id ? this.setState({ filters: active.includes(gr.id) ? active.filter((x) => x !== gr.id) : [gr.id], page: 0, acct: null, focus: null }) : this.setState({ filters: [], page: 0 }),
      dot: 'width: 10px; height: 10px; border-radius: var(--radius-full); background: color-mix(in srgb, var(' + gr.v + ') 30%, transparent); border: 1.5px solid var(' + gr.v + ')' }));
    const matched = all.filter(inAny).length;
    const go = (f) => () => this.setState({ filters: [f], acct: null, focus: null, query: '', page: 0 });
    const dot = (v) => 'flex: none; width: 10px; height: 10px; margin-top: var(--space-sm); border-radius: var(--radius-full); background: var(' + v + ')';
    const patterns = none ? [] : [
      { kind: 'Possible mule account', title: '3 cases pay account ending 4821', body: 'Three senders, three payee names, £6,690 since 13:43 GMT.', cta: 'Show these cases', go: go('pattern'), dot: dot('--fc-s1') },
      { kind: 'Crypto payees', title: '2 crypto exchange payments, both high risk', body: '£28,496 in total. One release is waiting for confirmation.', cta: 'Show crypto cases', go: go('crypto'), dot: dot('--fc-s3') },
      { kind: 'Signal check', title: 'Payment velocity is overridden 48% of the time', body: 'The rule may be too sensitive. Check the evidence closely.', cta: 'Show velocity cases', go: go('velocity'), dot: dot('--fc-s2') }
    ];


    // ---------- filter panel: edits a draft, applied with the primary button ----------
    const dr = this.state.draft || { ids: active, amt: this.state.amt, amtCustom: active.includes('range') };
    const setDr = (o) => this.setState({ draft: Object.assign({}, dr, o) });
    const drHas = (id) => dr.ids.includes(id);
    const drToggle = (id) => setDr({ ids: drHas(id) ? dr.ids.filter((x) => x !== id) : dr.ids.concat([id]) });
    const drCount = all.filter(passes(dr.ids, dr.amt)).filter(match).filter(acctOk).length;
    const menuIs = (id) => this.state.fpMenu === id;
    const toggleMenu = (id) => () => this.setState({ fpMenu: menuIs(id) ? null : id });
    const secOpen = (id) => !!this.state.fpSec[id];
    const toggleSec = (id) => () => this.setState({ fpSec: Object.assign({}, this.state.fpSec, { [id]: !secOpen(id) }) });
    const dueOn = dr.ids.find((x) => groupOf[x] === 'due'), amtOn = dr.ids.find((x) => groupOf[x] === 'amount');
    const pickSingle = (g, id, extra) => this.setState({ draft: Object.assign({}, dr, { ids: dr.ids.filter((x) => groupOf[x] !== g).concat(id ? [id] : []) }, extra || {}), fpMenu: null });
    const amtBad = dr.amt.min !== '' && dr.amt.max !== '' && Number(dr.amt.min) > Number(dr.amt.max);
    const group = (g, label, allLabel) => ({ type: 'group', id: g, label, open: secOpen(g), onToggle: toggleSec(g),
      options: [{ label: allLabel, all: true, checked: !dr.ids.some((x) => groupOf[x] === g), onChange: () => setDr({ ids: dr.ids.filter((x) => groupOf[x] !== g) }) }]
        .concat(GROUPS[g].map(([id, l]) => ({ label: l, checked: drHas(id), onChange: () => drToggle(id) }))) });
    const fpFields = [
      { type: 'menu', id: 'due', label: 'Due', value: dueOn ? names[dueOn] : 'Any time', open: menuIs('due'), onToggle: toggleMenu('due'),
        chips: [{ label: 'Any time', on: !dueOn, pick: () => pickSingle('due', null) }].concat(GROUPS.due.map(([id, l]) => ({ label: l, on: dueOn === id, pick: () => pickSingle('due', id) }))) },
      { type: 'menu', id: 'amount', label: 'Amount range', value: amtOn ? (amtOn === 'range' ? rangeName(dr.amt) : names[amtOn]) : 'All amounts', open: menuIs('amount'), onToggle: toggleMenu('amount'),
        chips: [{ label: 'All amounts', on: !amtOn && !dr.amtCustom, pick: () => pickSingle('amount', null, { amtCustom: false }) }]
          .concat(GROUPS.amount.filter(([id]) => id !== 'range').map(([id, l]) => ({ label: l, on: amtOn === id && !dr.amtCustom, pick: () => pickSingle('amount', id, { amtCustom: false }) })))
          .concat([{ label: 'Custom range', on: !!dr.amtCustom, pick: () => setDr({ amtCustom: true }) }]),
        custom: { on: !!dr.amtCustom, type: 'number', min: 0, fromLabel: 'From (£)', toLabel: 'To (£)', fromPh: '0', toPh: 'Any', from: dr.amt.min, to: dr.amt.max,
          onFrom: (v) => setDr({ amt: Object.assign({}, dr.amt, { min: v }) }), onTo: (v) => setDr({ amt: Object.assign({}, dr.amt, { max: v }) }),
          error: amtBad ? 'The From amount must be lower than the To amount.' : '', canApply: !amtBad && (dr.amt.min !== '' || dr.amt.max !== ''),
          apply: () => pickSingle('amount', 'range') } },
      group('reason', 'Reason', 'All reasons'),
      group('risk', 'Risk level', 'All risk levels'),
      group('status', 'Status', 'All statuses')
    ];
    const drDirty = dr.ids.filter((x) => groupOf[x] !== 'pattern').length > 0;
    const closeFp = () => this.setState({ fpOpen: false, fpMenu: null, draft: null });
    const fpEl = this.state.fpOpen ? fpPanel({ title: 'Filter', theme: this.props.theme === 'Dark' ? 'dark' : 'light', pos: this.state.fpPos, onClose: closeFp, fields: fpFields,
      left: drDirty ? { label: 'Reset', onClick: () => this.setState({ draft: { ids: dr.ids.filter((x) => groupOf[x] === 'pattern'), amt: { min: '', max: '' }, amtCustom: false }, fpMenu: null }) }
        : { label: 'Download report', onClick: () => csv(list, 'cases.csv') },
      primary: { label: drCount === 1 ? 'Show 1 case' : 'Show ' + drCount + ' cases', disabled: dr.ids.includes('range') && amtBad,
        onClick: () => this.setState({ filters: dr.ids, amt: dr.amtCustom || dr.ids.includes('range') ? dr.amt : { min: '', max: '' }, fpOpen: false, fpMenu: null, draft: null, page: 0 }) } }) : null;
    const filtered = active.length > 0 || !!q || !!this.state.acct || !!this.state.focus;
    const __r = {
      themeId: this.props.theme === 'Dark' ? 'dark' : 'light',
      navLinks: [{ label: 'Case review', href: '#/cases', icon: 'briefcase', current: true }, { label: 'Fraud patterns', href: '#/patterns', icon: 'shield' }, { label: 'Reports', href: '#', icon: 'chart' }],
      navUser: { name: 'Tomas Nunez', role: 'Operations analyst' },
      stats, rows, heads, filters, chips, hasChips: chips.length > 0,
      caseCount: loading ? '–' : String(total), countLabel: total + ' cases',
      filterOpen: this.state.fpOpen ? 'true' : 'false', fpEl, toggleFilters: (e) => { if (this.state.fpOpen) return closeFp(); const r = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null; this.setState({ fpOpen: true, fpMenu: null, draft: null, fpPos: r ? { left: r.left, top: r.bottom + 8 } : null }); },
      filterLabel: active.length ? 'Filter · ' + active.length : 'Filter',
      query: this.state.query, onSearch: (e) => this.setState({ query: e.target.value, page: 0 }),
      hasSelection: selIds.length > 0, noSelection: selIds.length === 0, selLabel: selIds.length + (selIds.length === 1 ? ' case selected' : ' cases selected'),
      claimSelected: () => claim(selIds),
      exportSelected: () => csv(all.filter((c) => this.state.sel[c.id]), 'selected-cases.csv'),
      exportAll: () => csv(list, 'cases.csv'),
      clearSelection: () => this.setState({ sel: {} }),
      allChecked, toggleAll: () => { const s = Object.assign({}, this.state.sel); shownIds.forEach((id) => { s[id] = !allChecked; }); this.setState({ sel: s }); },
      menuKeys: (e) => { if (e.key === 'Escape') this.setState({ menu: null }); },
      busy: loading, skeleton: [1, 2, 3, 4],
      showError: failed, retryBtn: F.Button ? h(F.Button, { variant: 'tertiary', size: 'sm', onClick: () => this.setState({ retried: true }) }, 'Try again') : null,
      showTable: !failed && (loading || rows.length > 0),
      showEmpty: !failed && !loading && rows.length === 0,
      emptyTitle: filtered && all.length ? 'No cases match.' : 'The queue is clear.',
      emptyBody: filtered && all.length ? 'Try another search, or clear the filters.' : 'New flagged payments will show here as they’re held.',
      canReset: !!(filtered && all.length), resetView: () => this.setState({ filters: [], query: '', acct: null, focus: null, page: 0 }),
      rangeText: total ? (page * PAGE + 1) + '–' + Math.min(total, page * PAGE + PAGE) + ' of ' + total : '0 of 0',
      prevDisabled: page === 0, nextDisabled: page >= pages - 1,
      prevPage: () => this.setState({ page: page - 1 }), nextPage: () => this.setState({ page: page + 1 }),
      hasToast: !!this.state.toast, toast: this.state.toast,
      gauge, confText: loading ? '–' : avg == null ? 'Unavailable' : avg + '%',
      confBasis: missing ? 'Based on ' + withConf.length + ' of ' + all.length + ' cases. ' + missing + ' has no confidence yet.' : '',
      patterns, patternCount: String(patterns.length),
      bubble, legend, hasTip: !!hov,
      tipStyle: hov ? 'left: ' + Math.min(75, Math.max(25, X(hov.risk) / W * 100)) + '%; top: ' + ((Y(hov.total) - R(hov.n)) / H * 100) + '%' : '',
      tipTitle: hov ? hov.label + ' · ' + hov.n + (hov.n === 1 ? ' case' : ' cases') : '', tipBody: hov ? gbp(hov.total) + ' at stake · average risk ' + hov.risk + '% · ' + hov.high + ' high risk' : '',
      bubbleNote: matched + ' of ' + all.length + ' open cases match a pattern. A case can match more than one. Click a bubble to show its cases in the table.'
    };
    return Object.assign(__r, { nkYes: true, nkNo: false });
  }
}

export default class CaseReview extends CaseReviewLogic {
  static defaultProps = {"theme":"Light","state":"Ready"};
  render() {
    const v: any = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div data-theme={v.themeId} style={{"minHeight":"100vh","display":"flex","alignItems":"stretch","background":"var(--color-background)","color":"var(--color-text-primary)","fontFamily":"var(--font-body)","fontSize":"var(--text-body)","lineHeight":"var(--leading-body)"}}>
        {" "}
        <div className="nk-side" style={{"position":"sticky","top":"0","height":"100vh","flex":"none","display":"flex"}}>
          {" "}
          <NokGrid.Sidebar showBorder={v.nkYes}>
            {" "}
            <NokGrid.SidebarHeader logo="ShieldCheck" title="FraudChek" subtext="Intelligent protection" showChevron={v.nkNo} />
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
        <main className="motion-rise-in qmain" style={{"flex":"1","minWidth":"0","padding":"var(--space-xl) var(--space-md)","boxSizing":"border-box","display":"flex","flexDirection":"column","gap":"var(--space-lg)"}}>
          {" "}
          <div className="fc-ph" style={{"padding":"0 var(--space-sm)"}}>
            {" "}
            <h1 className="fc-ph-title">
              {"Case review"}
            </h1>
            {" "}
            <p className="fc-ph-sub">
              {"Held payments waiting for an analyst decision. Saturday 12 Dec, 14:16 GMT."}
            </p>
            {" "}
          </div>
          {" "}
          <div className="toprow">
            {" "}
            <div className="kpis" role="group" aria-label="Queue summary. Pick one to filter the cases.">
              {" "}
              {(v.stats || []).map((s: any, s_i: number) => (
                <React.Fragment key={s_i}>
                  {" "}
                  <button type="button" className="kpi-btn" aria-pressed={s.pressed} onClick={s.pick}>
                    {" "}
                    <NokGrid.Kpi size="md" value={s.value} label={s.label} />
                    {" "}
                  </button>
                  {" "}
                </React.Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <section aria-labelledby="cases-h" style={{"display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
            {" "}
            <div style={{"padding":"0 var(--space-sm)"}}>
              {" "}
              <h2 id="cases-h" className="fc-ph-title">
                {"Cases"}
              </h2>
              {" "}
              <p className="fc-ph-sub">
                {"Suspicious payments held for review, due soonest first."}
              </p>
              {" "}
            </div>
            {" "}
            <div className="pnl" style={{"overflow":"visible"}}>
              {" "}
              <div className="tbar">
                {" "}
                {v.noSelection ? (
                  <>
                    {" "}
                    <div className="fp-anchor">
                      <button type="button" className="tool fp-trigger" aria-expanded={v.filterOpen} aria-haspopup="dialog" onClick={v.toggleFilters}>
                        {" "}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 4h18l-7 8.5V19l-4 2v-8.5L3 4z" />
                        </svg>
                        {" "}{v.filterLabel}{" "}
                      </button>
                      {v.fpEl}
                    </div>
                    {" "}
                  </>
                ) : null}
                {" "}
                {v.hasSelection ? (
                  <>
                    {" "}
                    <span className="body-sm" style={{"fontWeight":"600","padding":"0 var(--space-sm)"}} role="status">
                      {v.selLabel}
                    </span>
                    {" "}
                    <span className="vr" aria-hidden="true" />
                    {" "}
                    <button type="button" className="act" onClick={v.claimSelected}>
                      {" "}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      {"Claim"}
                    </button>
                    {" "}
                    <button type="button" className="act" onClick={v.exportSelected}>
                      {" "}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3v12" />
                        <path d="M7 10l5 5 5-5" />
                        <path d="M5 21h14" />
                      </svg>
                      {"Export"}
                    </button>
                    {" "}
                    <button type="button" className="act" onClick={v.clearSelection}>
                      {" "}
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" />
                      </svg>
                      {"Clear selection"}
                    </button>
                    {" "}
                  </>
                ) : null}
                {" "}
                <span style={{"flex":"1"}} />
                {" "}
                <label className="search">
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M20 20l-3.5-3.5" />
                  </svg>
                  {" "}
                  <span style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden","clip":"rect(0 0 0 0)"}}>
                    {"Search cases"}
                  </span>
                  {" "}
                  <input type="search" value={v.query} onInput={v.onSearch} placeholder="Search by name, last four digits, reason…" />
                  {" "}
                </label>
                {" "}
                <a href="#/review" className="fc-btn fc-btn-primary fc-btn-md" style={{"textDecoration":"none"}}>
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  {"Claim next case"}
                </a>
                {" "}
              </div>
              {" "}
              {v.hasChips ? (
                <>
                  {" "}
                  <div role="group" aria-label="Active filters" style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"var(--space-sm)","padding":"var(--space-sm)","borderTop":"var(--fc-hairline) solid var(--color-border-subtle)"}}>
                    {" "}
                    {(v.chips || []).map((ch: any, ch_i: number) => (
                      <React.Fragment key={ch_i}>
                        {" "}
                        <button type="button" className="chip" onClick={ch.remove} aria-label={ch.aria}>
                          {ch.label}{" "}
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" />
                          </svg>
                        </button>
                        {" "}
                      </React.Fragment>
                    ))}
                    {" "}
                    <button type="button" className="act" style={{"minHeight":"36px"}} onClick={v.resetView}>
                      {"Clear all"}
                    </button>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.showError ? (
                <>
                  {" "}
                  <div style={{"padding":"var(--space-md)"}}>
                    {" "}
                    <div style={{"display":"flex","flexDirection":"column","gap":"var(--space-sm)","alignItems":"flex-start"}}>
                      <NokGrid.Alert className="nk-fill" variant="error" title="Cases didn’t load." description="Check your connection, then try again. No payment has changed." />
                      <div>
                        {v.retryBtn}
                      </div>
                    </div>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.showTable ? (
                <>
                  {" "}
                  <div style={{"overflow":"visible"}}>
                    {" "}
                    <table className="q" aria-labelledby="cases-h" aria-busy={v.busy}>
                      <thead>
                        <tr>
                          <th scope="col" className="chk-cell" style={{"width":"44px"}}>
                            <label className="chk-hit">
                              <input type="checkbox" className="chk" checked={v.allChecked} onChange={v.toggleAll} aria-label="Select all cases on this page" />
                            </label>
                          </th>
                          {(v.heads || []).map((hd: any, hd_i: number) => (
                            <React.Fragment key={hd_i}>
                              <th scope="col" aria-sort={hd.aria} style={sx(hd.style)}>
                                {" "}
                                {hd.sortable ? (
                                  <>
                                    <button type="button" className="sortb" onClick={hd.sort}>
                                      {hd.icon}{hd.label}
                                    </button>
                                  </>
                                ) : null}
                                {" "}
                                {hd.plain ? (
                                  <>
                                    {hd.label}
                                  </>
                                ) : null}
                                {" "}
                              </th>
                            </React.Fragment>
                          ))}
                          <th scope="col" style={{"width":"44px"}}>
                            <span style={{"position":"absolute","width":"1px","height":"1px","overflow":"hidden","clip":"rect(0 0 0 0)"}}>
                              {"Actions"}
                            </span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {v.busy ? (
                          <>
                            {(v.skeleton || []).map((k: any, k_i: number) => (
                              <React.Fragment key={k_i}>
                                <tr>
                                  <td className="chk-cell" />
                                  <td>
                                    <div className="sk" style={{"width":"72px"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"120px"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"80px","marginLeft":"auto"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"120px"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"100px"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"40px"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"72px"}} />
                                  </td>
                                  <td>
                                    <div className="sk" style={{"width":"80px"}} />
                                  </td>
                                  <td />
                                </tr>
                              </React.Fragment>
                            ))}
                          </>
                        ) : null}
                        {(v.rows || []).map((c: any, c_i: number) => (
                          <React.Fragment key={c_i}>
                            <tr data-sel={c.sel}>
                              <td className="chk-cell">
                                <label className="chk-hit">
                                  <input type="checkbox" className="chk" checked={c.checked} onChange={c.toggle} aria-label={c.selLabel} />
                                </label>
                              </td>
                              <th scope="row" style={{"fontWeight":"400"}}>
                                <a className="case" href={c.href}>
                                  {c.id}
                                </a>
                              </th>
                              <td className="wrap">
                                {c.sender}
                                <span className="sub">
                                  {"…"}{c.senderAcct}
                                </span>
                              </td>
                              <td style={{"textAlign":"right","fontVariantNumeric":"tabular-nums","whiteSpace":"nowrap"}}>
                                {c.amount}
                              </td>
                              <td className="wrap">
                                {c.payee}
                                <span className="sub">
                                  {"…"}{c.acct}
                                </span>
                              </td>
                              <td title={c.reason}>
                                <span className="pill" style={sx(c.reasonStyle)}>
                                  {c.reason}
                                </span>
                              </td>
                              <td title={c.riskLabel}>
                                <div className="risk" aria-hidden="true">
                                  <div style={sx(c.riskStyle)} />
                                </div>
                                <span className="sub" aria-label={c.riskLabel}>
                                  {c.riskText}
                                </span>
                              </td>
                              <td style={{"whiteSpace":"nowrap"}}>
                                {c.due}
                                <span className="sub" style={sx(c.dueStyle)}>
                                  {c.dueIn}
                                </span>
                              </td>
                              <td title={c.status}>
                                <span className="pill" style={sx(c.pillStyle)}>
                                  {c.status}
                                </span>
                              </td>
                              <td className="mcell" style={{"position":"relative","paddingLeft":"0","paddingRight":"0"}}>
                                {" "}
                                <button type="button" className="kebab" aria-haspopup="menu" aria-expanded={c.menuOpen} aria-label={c.menuLabel} onClick={c.openMenu}>
                                  {" "}
                                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <circle cx="12" cy="5" r="1.8" />
                                    <circle cx="12" cy="12" r="1.8" />
                                    <circle cx="12" cy="19" r="1.8" />
                                  </svg>
                                </button>
                                {" "}
                                {c.menuOpen ? (
                                  <>
                                    {" "}
                                    <div role="menu" className="menu motion-scale-in" aria-label={c.menuLabel} onKeydown={v.menuKeys}>
                                      {" "}
                                      <a role="menuitem" className="mi" href={c.href}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                                          <circle cx="12" cy="12" r="3" />
                                        </svg>
                                        {"Open case"}
                                      </a>
                                      {" "}
                                      <button type="button" role="menuitem" className="mi" disabled={c.claimDisabled} onClick={c.claim}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                          <circle cx="12" cy="7" r="4" />
                                        </svg>
                                        {c.claimText}
                                      </button>
                                      {" "}
                                      <button type="button" role="menuitem" className="mi" onClick={c.related}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                          <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
                                          <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
                                        </svg>
                                        {"Show cases to this account"}
                                      </button>
                                      {" "}
                                      <button type="button" role="menuitem" className="mi" onClick={c.copy}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                          <rect x="9" y="9" width="12" height="12" rx="2" />
                                          <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                                        </svg>
                                        {"Copy case number"}
                                      </button>
                                      {" "}
                                    </div>
                                    {" "}
                                  </>
                                ) : null}
                                {" "}
                              </td>
                            </tr>
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.showEmpty ? (
                <>
                  {" "}
                  <div style={{"display":"flex","flexDirection":"column","alignItems":"center","gap":"var(--space-sm)","padding":"var(--space-xl) var(--space-md)","textAlign":"center"}}>
                    {" "}
                    <p className="body-strong" style={{"margin":"0"}}>
                      {v.emptyTitle}
                    </p>
                    {" "}
                    <p className="body-sm" style={{"margin":"0","color":"var(--color-text-secondary)"}}>
                      {v.emptyBody}
                    </p>
                    {" "}
                    {v.canReset ? (
                      <>
                        {" "}
                        <NokGrid.Button variant="tertiary" size="sm" onClick={v.resetView}>
                          {"Clear search and filters"}
                        </NokGrid.Button>
                        {" "}
                      </>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              <div className="tfoot">
                {" "}
                <button type="button" className="act" onClick={v.exportAll}>
                  {" "}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 15V3" />
                    <path d="M7 8l5-5 5 5" />
                    <path d="M5 13v7h14v-7" />
                  </svg>
                  {"Download CSV file"}
                </button>
                {" "}
                <div style={{"display":"flex","alignItems":"center","gap":"var(--space-xs)"}}>
                  {" "}
                  <span className="body-sm" aria-live="polite">
                    {v.rangeText}
                  </span>
                  {" "}
                  <button type="button" className="kebab" aria-label="Previous page" disabled={v.prevDisabled} onClick={v.prevPage}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M15 6l-6 6 6 6" />
                    </svg>
                  </button>
                  {" "}
                  <button type="button" className="kebab" aria-label="Next page" disabled={v.nextDisabled} onClick={v.nextPage}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </button>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            {v.hasToast ? (
              <>
                {" "}
                <div className="toast motion-rise-in" role="status">
                  {v.toast}
                </div>
                {" "}
              </>
            ) : null}
            {" "}
            <p className="body-sm" style={{"margin":"0","padding":"0 var(--space-sm)","color":"var(--color-text-secondary)"}}>
              {"Risk level is the AI’s risk score for the payment. It’s not the same as confidence. Opening a case doesn’t move any money."}
            </p>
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
