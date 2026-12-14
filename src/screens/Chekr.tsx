// @ts-nocheck
// Generated from the Fraud Chek design canvas (Chekr.dc.html). Logic is kept as designed;
// the markup was converted from the canvas template to JSX.
import React from 'react';
import ReactDOM from 'react-dom';
import { NokGrid } from '../nokgrid';
import { sx } from '../lib/sx';

const css = "body{margin:0}\na{color:var(--color-text-primary);text-decoration-color:var(--color-primary);text-underline-offset:3px;transition:text-decoration-color var(--duration-fast) var(--ease-standard)}a:hover{text-decoration-thickness:2px}\nbutton:focus-visible,a:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.t{border-collapse:separate;border-spacing:0;overflow:clip;width:100%;min-width:760px}\n.t th,.t td{text-align:left;vertical-align:top;padding:var(--space-sm) var(--space-md);border-bottom:var(--fc-hairline) solid var(--color-border-subtle);font-size: var(--text-small);line-height: var(--leading-small)}\n\n.ptgrid{display:flex;flex-direction:column;gap:var(--space-sm)}\n.ptbar{display:flex;align-items:center;justify-content:flex-end;gap:var(--space-md)}\n.ptc-all{background:none;border:0;padding:6px 0;font:inherit;font-size:14px;font-weight:600;color:var(--nok-color-text-brand);cursor:pointer;min-height:32px}\n.ptc-all:hover{text-decoration:underline}\n.ptc-all:focus-visible,.ptc-tog:focus-visible{outline:2px solid var(--nok-color-border-focus);outline-offset:2px;border-radius:6px}\n.ptc{display:flex;flex-direction:column;padding:0;background:var(--nok-color-background-surface,#fff);border:1px solid var(--nok-color-border-default);border-radius:var(--nok-spacing-radius-lg,8px);min-width:0}\n.ptc-t{margin:0;font-family:var(--font-display);font-size:16px;line-height:22px;font-weight:600}\n.ptc-d{margin:0;display:flex;flex-direction:column;gap:var(--space-sm)}\n.ptc-d > div{padding:var(--space-sm) var(--space-md);border-radius:var(--nok-spacing-radius-md,6px);background:color-mix(in srgb,var(--nok-color-background-sunken) 55%,var(--nok-color-background-surface,#fff))}\n.ptc-d dt{font-size:12px;line-height:16px;font-weight:600;color:var(--nok-color-text-secondary)}\n.ptc-d dd{margin:2px 0 0;font-size:14px;line-height:20px;color:var(--nok-color-text-primary)}\n.ptc-d > div.miss{background:none;border:1px dashed var(--nok-color-border-strong)}\n.ptc-d > div.miss dd{color:var(--nok-color-text-secondary);font-style:italic}\n.ptc-warn{margin:0;color:var(--nok-color-text-primary);padding-left:var(--space-sm);border-left:3px solid var(--nok-color-icon-warning, #d97706)}\n.pe .fp{width:600px}\n.pe-f{display:flex;flex-direction:column;gap:var(--space-md)}\n\n.ptc-h{margin:0}\n.ptc-tog{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md) var(--nok-spacing-component-xl,24px);cursor:pointer;min-height:64px;color:var(--nok-color-text-primary)}\n.ptc-tog:hover{background:color-mix(in srgb,var(--nok-color-background-sunken) 40%,transparent)}\n.ptc-chev{flex:none;color:var(--nok-color-text-secondary);transition:transform .2s ease}\n.ptc.open .ptc-chev{transform:rotate(180deg)}\n.ptc.open .ptc-tog{border-bottom:1px solid var(--nok-color-border-default)}\n.ptc-b{display:flex;flex-direction:column;gap:var(--space-md);padding:var(--space-md) var(--nok-spacing-component-xl,24px) var(--nok-spacing-component-xl,24px)}\n@media (prefers-reduced-motion: reduce){.ptc-chev{transition:none}}\n\n.chk-row{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:var(--space-lg);align-items:start}\n.chk-row > section{min-width:0}\n.chk-chart{position:sticky;top:var(--space-lg)}\n@media (max-width: 1100px){.chk-row{grid-template-columns:minmax(0,1fr)}.chk-chart{position:static}}\n.pt-head{display:flex;align-items:center;justify-content:space-between;gap:var(--space-md)}\n.pt-head > :last-child{flex:none}\n\n/* risk severity */\n.sev{display:inline-flex;align-items:center;gap:6px;flex:none;font-size:12px;line-height:16px;font-weight:600;color:var(--nok-color-text-primary);white-space:nowrap}\n.sev-dot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--sevc)}\n.sev-low,.sev-o.sev-low{--sevc:#8a8f98}\n.sev-medium,.sev-o.sev-medium{--sevc:#d99a00}\n.sev-high,.sev-o.sev-high{--sevc:#e8590c}\n.sev-critical,.sev-o.sev-critical{--sevc:#c92a2a}\n.sev-none{--sevc:transparent;color:var(--nok-color-text-secondary);font-weight:400}\n.sev-none .sev-dot{border:1px dashed var(--nok-color-border-strong)}\n.sev-f{border:0;margin:0;padding:0;min-width:0;display:flex;flex-direction:column;gap:6px}\n.sev-f legend{padding:0;font-size:14px;line-height:20px;font-weight:600;color:var(--nok-color-text-primary)}\n.sev-f .req{color:var(--nok-color-text-error)}\n.sev-help,.sev-hint{margin:0;font-size:12px;line-height:16px;color:var(--nok-color-text-secondary)}\n.sev-hint.e{color:var(--nok-color-text-error)}\n.sev-opts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space-sm)}\n.sev-o{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 12px;border-radius:999px;border:1px solid var(--nok-color-border-default);background:var(--nok-color-background-surface,#fff);font:inherit;font-size:14px;font-weight:600;color:var(--nok-color-text-primary);cursor:pointer}\n.sev-o:hover{border-color:var(--nok-color-border-strong)}\n.sev-o.on{border-color:var(--nok-color-text-primary);box-shadow:inset 0 0 0 1px var(--nok-color-text-primary);background:var(--nok-color-background-sunken)}\n.sev-o:focus-visible{outline:2px solid var(--nok-color-border-focus);outline-offset:2px}\n.sev-f.err .sev-o{border-color:var(--nok-color-text-error)}\n.ptc-d > div.sevp{border-left:3px solid var(--sevc,#999)}\n.ptc-meta{display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px}";

class ChekrLogic extends React.Component<any, any> {
  constructor(props) {
    super(props);
    this.state = {
      range: 'day', hover: null, openPt: {}, edit: null, form: null, tried: false, toast: '',
      pats: [
        { id: 'mule', name: 'Possible mule account', cases: 3, updated: '12 Dec, Tomas Nunez',
          looks: 'Three or more different senders pay the same beneficiary account within a few hours, often using a different payee name each time.',
          means: 'The account may belong to a money mule, collecting stolen or scammed money before moving it on.',
          why: 'Money sent to a mule account is usually gone within hours. Holding it gives us time to stop the loss and protect each sender.',
          sev: 'high', sevWhy: 'Several customers can lose money at once, and funds leave the mule account within hours, so recovery is rare.' },
        { id: 'crypto', name: 'Crypto payees', cases: 2, updated: '9 Dec, Priya Shah',
          looks: 'A customer pays a crypto exchange for the first time, or sends much more than their usual crypto payments.',
          means: 'Investment and romance scammers often ask victims to buy crypto and send it on to them.',
          why: 'Crypto transfers are very hard to recover once sent. A short hold lets us check the customer isn’t being coached by a scammer.',
          sev: 'critical', sevWhy: 'Victims often send large sums, sometimes their savings, and crypto can’t be pulled back once it moves.' },
        { id: 'velocity', name: 'Signal check: payment velocity', cases: 3, updated: '2 Dec, Tomas Nunez',
          looks: 'Many payments leave one account in a short time, well above the sender’s normal pace.',
          means: 'The account may have been taken over, or the customer may be under pressure to move money fast.',
          why: 'Fast, repeated payments can empty an account within minutes. Checking the first ones can stop the rest.',
          sev: 'medium', sevWhy: 'Many velocity flags turn out to be genuine, but a real takeover can drain the account, so the risk rises with the amount.' },
        { id: 'cop', name: 'Payee name mismatch', cases: 0, updated: '13 Dec, Tomas Nunez',
          looks: 'The name the customer typed doesn’t match the name held by the receiving bank (Confirmation of Payee says no match).',
          means: 'The customer may have been sent fake bank details, for example in an invoice scam.',
          why: '', sev: 'high', sevWhy: 'Invoice scams are often for large amounts, and the money is hard to get back once paid.' }
      ]
    };
  }
  componentWillUnmount() { clearTimeout(this._t); }
  say(t) { clearTimeout(this._t); this.setState({ toast: t }); this._t = setTimeout(() => this.setState({ toast: '' }), 6000); }
  renderVals() {
    const h = React.createElement, st = this.state, set = (o) => this.setState(o), N = NokGrid || {};
    // ---------- AI confidence over time (sample data) ----------
    // hourly points ending 14:00 GMT, Monday 14 Dec. Confidence dips overnight when fewer, odder payments arrive.
    const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const hourly = (n) => {
      const labels = [], values = [];
      for (let k = n - 1; k >= 0; k--) {
        const t = 14 - k, hr = ((t % 24) + 24) % 24, day = Math.floor(t / 24), dow = DAYS[((day % 7) + 7) % 7];
        const night = hr < 6 ? 6 : hr < 8 ? 3 : 0;
        const v = 78 - night + 2.2 * Math.sin(k * 0.9) + 1.4 * Math.sin(k * 0.37 + 1) - (k > 100 ? 2 : 0);
        labels.push((n > 24 ? dow + ' ' : '') + String(hr).padStart(2, '0') + ':00');
        values.push(Math.round(v));
      }
      return { labels, values };
    };
    const R = {
      day: Object.assign({ tab: '24 hours', unit: 'Per hour, last 24 hours (to 14:00 GMT today).', words: 'last 24 hours', dots: true }, hourly(24)),
      three: Object.assign({ tab: '3 days', unit: 'Per hour, last 3 days.', words: 'last 3 days', dots: false }, hourly(72)),
      week: Object.assign({ tab: '7 days', unit: 'Per hour, last 7 days.', words: 'last 7 days', dots: false }, hourly(168))
    };
    const keys = ['day', 'three', 'week'], D = R[st.range];
    const avg = Math.round(D.values.reduce((a, v) => a + v, 0) / D.values.length);
    const lo = D.values.reduce((m, v, i) => v < D.values[m] ? i : m, 0), hi = D.values.reduce((m, v, i) => v > D.values[m] ? i : m, 0);
    // own SVG line: the y axis is fixed at 50 to 100% so it never shows impossible values above 100%
    const W = 720, H = 300, ml = 40, mr = 44, mt = 16, mb = 34, pw = W - ml - mr, ph = H - mt - mb, YMIN = 50, YMAX = 100;
    const n = D.values.length, X = (i) => ml + (n === 1 ? pw / 2 : i / (n - 1) * pw), Y = (v) => mt + ph - (Math.max(YMIN, Math.min(YMAX, v)) - YMIN) / (YMAX - YMIN) * ph;
    const txt = { fontFamily: 'var(--font-body)', fontVariantNumeric: 'tabular-nums', fontSize: 12 };
    const g = [];
    [50, 60, 70, 80, 90, 100].forEach((t) => {
      g.push(h('line', { key: 'g' + t, x1: ml, x2: W - mr, y1: Y(t), y2: Y(t), style: { stroke: 'var(--nok-color-border-default)', strokeWidth: 1, strokeDasharray: t === YMIN ? 'none' : '3 4' } }));
      g.push(h('text', { key: 'gt' + t, x: ml - 10, y: Y(t) + 4, textAnchor: 'end', style: Object.assign({ fill: 'var(--nok-color-text-secondary)' }, txt) }, t + '%'));
    });
    const step = n <= 24 ? 3 : n <= 72 ? 12 : 24;
    D.labels.forEach((l, i) => {
      const hr = l.slice(-5), show = n <= 24 ? (n - 1 - i) % step === 0 : hr === '00:00' || (n <= 72 && hr === '12:00');
      if (!show) return;
      g.push(h('line', { key: 'xt' + i, x1: X(i), x2: X(i), y1: mt + ph, y2: mt + ph + 4, style: { stroke: 'var(--nok-color-border-strong)' } }));
      g.push(h('text', { key: 'xl' + i, x: X(i), y: mt + ph + 20, textAnchor: 'middle', style: Object.assign({ fill: 'var(--nok-color-text-secondary)' }, txt) }, n <= 24 ? hr : (hr === '00:00' ? l.slice(0, 3) : '12:00')));
    });
    const pts = D.values.map((v, i) => X(i).toFixed(1) + ',' + Y(v).toFixed(1));
    g.push(h('path', { key: 'area', d: 'M' + X(0) + ',' + Y(YMIN) + ' L' + pts.join(' L') + ' L' + X(n - 1) + ',' + Y(YMIN) + ' Z', style: { fill: 'color-mix(in srgb, var(--nok-color-chart-1) 12%, transparent)' } }));
    g.push(h('line', { key: 'tgt', x1: ml, x2: W - mr, y1: Y(70), y2: Y(70), style: { stroke: 'var(--nok-color-text-secondary)', strokeWidth: 1.5, strokeDasharray: '6 4' } }));
    g.push(h('text', { key: 'tgtl', x: W - mr + 8, y: Y(70) + 4, style: Object.assign({ fill: 'var(--nok-color-text-secondary)' }, txt) }, '70%'));
    g.push(h('polyline', { key: 'line', points: pts.join(' '), style: { fill: 'none', stroke: 'var(--nok-color-chart-1)', strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' } }));
    if (D.dots) D.values.forEach((v, i) => g.push(h('circle', { key: 'd' + i, cx: X(i), cy: Y(v), r: 3.5, style: { fill: 'var(--nok-color-background-surface, #fff)', stroke: 'var(--nok-color-chart-1)', strokeWidth: 2 } })));
    const hv = st.hover;
    if (hv != null && hv >= 0 && hv < n) {
      const v = D.values[hv], t = D.labels[hv] + ' · ' + v + '%', tw = t.length * 6.8 + 20, tx = Math.max(ml, Math.min(W - mr - tw, X(hv) - tw / 2)), ty = Math.max(0, Y(v) - 44);
      g.push(h('g', { key: 'hv', style: { pointerEvents: 'none' } },
        h('line', { x1: X(hv), x2: X(hv), y1: mt, y2: mt + ph, style: { stroke: 'var(--nok-color-border-strong)', strokeWidth: 1 } }),
        h('circle', { cx: X(hv), cy: Y(v), r: 5, style: { fill: 'var(--nok-color-chart-1)', stroke: 'var(--nok-color-background-surface, #fff)', strokeWidth: 2 } }),
        h('rect', { x: tx, y: ty, width: tw, height: 26, rx: 6, style: { fill: 'var(--nok-color-background-inverse, #141414)' } }),
        h('text', { x: tx + tw / 2, y: ty + 17, textAnchor: 'middle', style: Object.assign({ fill: 'var(--nok-color-text-inverse, #fff)', fontWeight: 500 }, txt) }, t)));
    }
    const pick = (e) => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * W; const i = Math.round((x - ml) / pw * (n - 1)); set({ hover: Math.max(0, Math.min(n - 1, i)) }); };
    g.push(h('rect', { key: 'hit', x: 0, y: 0, width: W, height: H, style: { fill: 'transparent' } }));
    const confChart = h('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', role: 'img', tabIndex: 0, style: { display: 'block', overflow: 'visible', outline: 'none' },
      'aria-label': 'Average AI confidence per hour, ' + D.words + '. Average ' + avg + '%, highest ' + D.values[hi] + '% at ' + D.labels[hi] + ', lowest ' + D.values[lo] + '% at ' + D.labels[lo] + '. Hover or use the arrow keys to read each hour.',
      onMouseMove: pick, onMouseLeave: () => set({ hover: null }),
      onKeyDown: (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const c = hv == null ? n - 1 : hv; set({ hover: Math.max(0, Math.min(n - 1, c + (e.key === 'ArrowRight' ? 1 : -1))) }); } },
      onBlur: () => set({ hover: null }) }, g);
    const confActions = N.TabGroup ? h(N.TabGroup, { appearance: 'filled', width: 'intrinsic', activeIndex: keys.indexOf(st.range), onActiveIndexChange: (i) => set({ range: keys[i], hover: null }), 'aria-label': 'Period' }, keys.map((k) => h(N.Tab, { key: k, label: R[k].tab, size: 'small' }))) : null;
    // ---------- fraud pattern types ----------
    const SEV = [
      { id: 'low', label: 'Low', hint: 'Small loss that can usually be recovered.' },
      { id: 'medium', label: 'Medium', hint: 'Real loss is possible, but it can often be recovered.' },
      { id: 'high', label: 'High', hint: 'Large or hard-to-recover loss.' },
      { id: 'critical', label: 'Critical', hint: 'Loss is likely and can’t be recovered, or a vulnerable customer is at risk.' }];
    const sevOf = (id) => SEV.find((x) => x.id === id);
    const hasSev = (p) => !!(p.sev && (p.sevWhy || '').trim());
    const complete = (p) => !!(p.looks.trim() && p.means.trim() && p.why.trim() && hasSev(p));
    const PARTS = [['looks', 'What it looks like'], ['means', 'What it means'], ['why', 'Why it needs to be flagged']];
    const open = (p) => set({ edit: p ? p.id : 'new', form: p ? { name: p.name, looks: p.looks, means: p.means, why: p.why, sev: p.sev || '', sevWhy: p.sevWhy || '' } : { name: '', looks: '', means: '', why: '', sev: '', sevWhy: '' }, tried: false });
    const pats = st.pats.map((p) => {
      const ok = complete(p), missing = PARTS.filter(([k]) => !p[k].trim()).map(([, l]) => '“' + l.toLowerCase() + '”').concat(hasSev(p) ? [] : ['“risk severity”']);
      const sv = sevOf(p.sev);
      return {
        hid: 'pt-' + p.id, bid: 'ptb-' + p.id, name: p.name, draft: !ok,
        open: !!st.openPt[p.id], expanded: st.openPt[p.id] ? 'true' : 'false', cls: 'ptc' + (st.openPt[p.id] ? ' open' : ''),
        toggle: () => set({ openPt: Object.assign({}, st.openPt, { [p.id]: !st.openPt[p.id] }) }),
        badge: ok ? 'In use by Chekr' : 'Draft', badgeVariant: ok ? 'success' : 'warning',
        meta: (ok ? (p.cases === 1 ? '1 open case matches' : p.cases + ' open cases match') : 'Not in use') + ' · Updated ' + p.updated,
        parts: PARTS.map(([k, l]) => ({ label: l, text: p[k].trim() || 'Not added yet', cls: p[k].trim() ? '' : 'miss' })).concat([{ label: 'Risk severity' + (sv ? ': ' + sv.label : ''), text: (p.sevWhy || '').trim() || (sv ? 'Level set. Explain why it’s ' + sv.label.toLowerCase() + ' to finish it.' : 'Not added yet'), cls: hasSev(p) ? 'sevp sev-' + p.sev : 'miss' }]),
        sevLabel: sv ? sv.label + ' risk' : 'Severity not set', sevCls: 'sev sev-' + (sv ? sv.id : 'none'),
        warn: 'Chekr can’t make a decision on this pattern until you add ' + (missing.length > 1 ? missing.slice(0, -1).join(', ') + ' and ' + missing[missing.length - 1] : missing[0]) + '.',
        editBtn: N.Button ? h(N.Button, { variant: 'tertiary', size: 'sm', icon: 'Pencil', iconPosition: 'left', onClick: () => open(p), 'aria-label': (ok ? 'Edit ' : 'Add missing details to ') + p.name }, ok ? 'Edit' : 'Add missing details') : null
      };
    });
    const addBtn = N.Button ? h(N.Button, { variant: 'primary', size: 'md', icon: 'Plus', iconPosition: 'left', onClick: () => open(null) }, 'Add pattern type') : null;
    // ---------- add / edit overlay ----------
    let editor = null;
    if (st.edit && st.form) {
      const f = st.form, isNew = st.edit === 'new', setF = (k) => (e) => set({ form: Object.assign({}, f, { [k]: e.target.value }) });
      const close = () => set({ edit: null, form: null, tried: false });
      const all3 = PARTS.every(([k]) => f[k].trim()) && !!f.sev && !!f.sevWhy.trim();
      const save = (use) => {
        if (!f.name.trim() || (use && !all3)) { set({ tried: use ? 'use' : 'draft' }); return; }
        const rec = { name: f.name.trim(), looks: f.looks.trim(), means: f.means.trim(), why: f.why.trim(), sev: f.sev, sevWhy: f.sevWhy.trim(), updated: '14 Dec, Tomas Nunez' };
        const list = isNew ? st.pats.concat([Object.assign({ id: 'p' + Date.now(), cases: 0 }, rec)]) : st.pats.map((p) => p.id === st.edit ? Object.assign({}, p, rec) : p);
        const sid = isNew ? list[list.length - 1].id : st.edit;
        set({ pats: list, edit: null, form: null, tried: false, openPt: Object.assign({}, st.openPt, { [sid]: true }) });
        this.say(use && all3 ? '“' + rec.name + '” is saved. Chekr will look for it from the next payment it checks.' : '“' + rec.name + '” is saved as a draft. Chekr won’t use it until all four details are added.');
      };
      const help = {
        looks: 'The signals Chekr should spot. For example: several senders paying one account within hours.',
        means: 'The likely fraud behind it, in plain words.',
        why: 'The harm it can cause, and why an analyst needs to review it.'
      };
      const err = (k) => st.tried === 'use' && !f[k].trim();
      const nameErr = !!st.tried && !f.name.trim();
      const fields = [
        N.Input ? h(N.Input, { key: 'n', label: 'Pattern name', required: true, value: f.name, onChange: setF('name'), placeholder: 'For example: Payee name mismatch', state: nameErr ? 'error' : 'default', helperText: nameErr ? 'Give the pattern a name.' : 'A short name analysts will recognise.' }) : null
      ].concat(PARTS.map(([k, l]) => N.TextArea ? h(N.TextArea, { key: k, leadingLabel: l, required: true, value: f[k], onChange: setF(k), height: 88, state: err(k) ? 'error' : 'default', helperText: err(k) ? 'Add ' + l.toLowerCase() + '. Chekr needs it to make a decision.' : help[k] }) : null));
      const sevErr = st.tried === 'use' && !f.sev, sevWhyErr = st.tried === 'use' && !f.sevWhy.trim(), cur = sevOf(f.sev);
      const pickSev = (id) => set({ form: Object.assign({}, f, { sev: id }) });
      const sevKey = (e) => { const i = SEV.findIndex((x) => x.id === f.sev); let n = -1; if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % SEV.length; if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + SEV.length) % SEV.length; if (n >= 0) { e.preventDefault(); pickSev(SEV[n].id); const b = e.currentTarget.querySelectorAll('button')[n]; b && b.focus(); } };
      fields.push(h('fieldset', { key: 'sev', className: 'sev-f' + (sevErr ? ' err' : '') },
        h('legend', null, 'Risk severity', h('span', { className: 'req', 'aria-hidden': 'true' }, ' *')),
        h('p', { className: 'sev-help' }, 'How much harm this pattern can do. Chekr combines it with how sure it is to set each payment’s risk level.'),
        h('div', { className: 'sev-opts', role: 'radiogroup', 'aria-label': 'Risk severity', onKeyDown: sevKey },
          SEV.map((x, i) => h('button', { key: x.id, type: 'button', role: 'radio', 'aria-checked': f.sev === x.id ? 'true' : 'false', tabIndex: (f.sev ? f.sev === x.id : i === 0) ? 0 : -1, className: 'sev-o sev-' + x.id + (f.sev === x.id ? ' on' : ''), onClick: () => pickSev(x.id) },
            h('span', { className: 'sev-dot', 'aria-hidden': 'true' }), h('span', { className: 'sev-l' }, x.label)))),
        h('p', { className: 'sev-hint' + (sevErr ? ' e' : ''), 'aria-live': 'polite' }, sevErr ? 'Choose a severity. Chekr needs it to set the risk level.' : cur ? cur.label + ': ' + cur.hint : 'Choose the level that fits the worst likely outcome.')));
      fields.push(N.TextArea ? h(N.TextArea, { key: 'sevWhy', leadingLabel: 'Why this severity', required: true, value: f.sevWhy, onChange: setF('sevWhy'), height: 72, state: sevWhyErr ? 'error' : 'default', helperText: sevWhyErr ? 'Explain why this level fits. Chekr needs it to make a decision.' : 'For example: how much is usually at stake, and whether the money can be recovered.' }) : null);
      const panel = h('div', { className: 'fp', tabIndex: -1, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'pe-title', onMouseDown: (e) => e.stopPropagation() },
        h('div', { className: 'fp-head' },
          h('h2', { id: 'pe-title', className: 'fp-title' }, isNew ? 'Add pattern type' : 'Edit pattern type'),
          h('button', { type: 'button', className: 'fp-x', 'aria-label': 'Close', onClick: close },
            h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M6 6l12 12M18 6L6 18' })))),
        N.Alert ? h('div', { className: 'cx-fill' }, h(N.Alert, { className: 'nk-fill', variant: all3 ? 'success' : 'info', title: all3 ? 'Chekr has everything it needs.' : 'Chekr needs all four details to use this pattern.', description: all3 ? 'Save to start using this pattern on new payments.' : 'You can save it as a draft and finish it later. Chekr won’t flag payments for a draft.' })) : null,
        h('div', { className: 'pe-f' }, fields),
        h('div', { className: 'fp-foot' },
          h('button', { type: 'button', className: 'fp-btn2', onClick: () => save(false) }, 'Save as draft'),
          N.Button ? h(N.Button, { variant: 'primary', size: 'lg', onClick: () => save(true) }, 'Save and use in Chekr') : null));
      const lockRef = (node) => { if (node) { document.body.style.overflow = 'hidden'; if (!node.__f) { node.__f = true; const x = node.querySelector('.fp'); try { x && x.focus({ preventScroll: true }); } catch (e) {} } } else { document.body.style.overflow = ''; } };
      const layer = h('div', { className: 'fp-layer pe', 'data-theme': this.props.theme === 'Dark' ? 'dark' : 'light', ref: lockRef, onMouseDown: (e) => { if (e.target === e.currentTarget) close(); }, onKeyDown: (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } } }, panel);
      const RD = ReactDOM;
      editor = RD && RD.createPortal ? h(React.Fragment, null, RD.createPortal(layer, document.body)) : layer;
    }
    const inUse = st.pats.filter(complete).length;
    const allOpen = st.pats.length > 0 && st.pats.every((p) => st.openPt[p.id]);
    return {
      themeId: this.props.theme === 'Dark' ? 'dark' : 'light', nkYes: true, nkNo: false,
      kAvg: avg + '%', kAvgLabel: 'Average AI confidence, ' + D.words, kInUse: inUse + ' of ' + st.pats.length,
      confSub: D.unit + ' Confidence is how sure Chekr is that a flag is right. It isn’t the risk score.',
      confFoot: 'The axis starts at 50%. Dashed line: 70%, below it analysts should check the evidence closely. Highest hour ' + D.values[hi] + '% (' + D.labels[hi] + '), lowest ' + D.values[lo] + '% (' + D.labels[lo] + ').',
      ptSummary: inUse + ' in use by Chekr' + (st.pats.length - inUse ? ', ' + (st.pats.length - inUse) + ' draft' + (st.pats.length - inUse === 1 ? '' : 's') : ''),
      ptAllLabel: allOpen ? 'Collapse all' : 'Expand all',
      ptAllToggle: () => set({ openPt: allOpen ? {} : Object.fromEntries(st.pats.map((p) => [p.id, true])) }),
      confChart, confActions, pats, addBtn, editor, hasToast: !!st.toast, toast: st.toast
    };
  }
}

export default class Chekr extends ChekrLogic {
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
          <NokGrid.Sidebar showBorder={v.nkYes}>
            {" "}
            <NokGrid.SidebarHeader logo="ShieldCheck" title="FraudChek" subtext="Intelligent protection" showChevron={v.nkNo} />
            {" "}
            <NokGrid.SidebarContent>
              {" "}
              <NokGrid.SidebarGroup label="Workspace">
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="Inbox" label="Case review" href="#/cases" />
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="ShieldAlert" label="Fraud patterns" href="#/patterns" />
                {" "}
                <NokGrid.MenuItem size="md" showLeadingIcon={v.nkYes} showLabel={v.nkYes} icon="Cpu" label="Chekr" href="#/chekr" state="active" ariaCurrent="page" />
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
        <main className="motion-rise-in" style={{"flex":"1","minWidth":"0","maxWidth":"var(--grid-max-width)","margin":"0 auto","padding":"var(--space-xl) var(--space-lg) var(--space-xl)","boxSizing":"border-box","display":"flex","flexDirection":"column","gap":"var(--space-lg)"}}>
          {" "}
          <div className="fc-ph">
            <h1 className="fc-ph-title">
              {"Chekr"}
            </h1>
            <p className="fc-ph-sub">
              {"The AI agent that checks every payment and flags the risky ones. See how sure it has been, and teach it the fraud patterns to look for."}
            </p>
          </div>
          {" "}
          <div className="kpis" role="group" aria-label="Chekr at a glance">
            {" "}
            <NokGrid.Kpi size="md" value={v.kAvg} label={v.kAvgLabel} />
            {" "}
            <NokGrid.Kpi size="md" value="4,212" label="Payments checked today" />
            {" "}
            <NokGrid.Kpi size="md" value="38" label="Payments flagged today" />
            {" "}
            <NokGrid.Kpi size="md" value={v.kInUse} label="Pattern types Chekr can use" />
            {" "}
          </div>
          {" "}
          <div className="chk-row">
            {" "}
            <section className="chk-chart" aria-label="AI confidence over time">
              {" "}
              <NokGrid.ChartFrame className="nk-frame" title="AI confidence over time" subtitle={v.confSub} showActions={v.nkYes} actions={v.confActions} showFootnote={v.nkYes} footnote={v.confFoot}>
                {" "}{v.confChart}{" "}
              </NokGrid.ChartFrame>
              {" "}
            </section>
            {" "}
            <section aria-labelledby="pt-h" className="chk-pt" style={{"display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
              {" "}
              <div className="pt-head">
                {" "}
                <div className="fc-ph" style={{"flex":"1 1 auto","minWidth":"0"}}>
                  <h2 id="pt-h" className="fc-ph-title">
                    {"Fraud pattern types"}
                  </h2>
                  <p className="fc-ph-sub">
                    {v.ptSummary}
                  </p>
                </div>
                {" "}{v.addBtn}{" "}
              </div>
              {" "}
              {v.hasToast ? (
                <>
                  {" "}
                  <div role="status" className="cx-fill">
                    <NokGrid.Alert className="nk-fill" variant="success" title={v.toast} />
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              <div className="ptgrid">
                {" "}
                {(v.pats || []).map((p: any, p_i: number) => (
                  <React.Fragment key={p_i}>
                    {" "}
                    <article className={p.cls}>
                      {" "}
                      <h3 className="ptc-h">
                        {" "}
                        <button type="button" className="ptc-tog" id={p.hid} aria-expanded={p.expanded} aria-controls={p.bid} onClick={p.toggle}>
                          {" "}
                          <span style={{"display":"flex","flexDirection":"column","gap":"4px","minWidth":"0","flex":"1"}}>
                            {" "}
                            <span className="ptc-t">
                              {p.name}
                            </span>
                            {" "}
                            <span className="ptc-meta">
                              <span className={p.sevCls}>
                                <span className="sev-dot" aria-hidden="true" />
                                {p.sevLabel}
                              </span>
                              <span className="body-sm" style={{"color":"var(--color-text-secondary)","fontWeight":"400"}}>
                                {p.meta}
                              </span>
                            </span>
                            {" "}
                          </span>
                          {" "}
                          <NokGrid.Badge label={p.badge} variant={p.badgeVariant} appearance="tinted" />
                          {" "}
                          <svg className="ptc-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                          {" "}
                        </button>
                        {" "}
                      </h3>
                      {" "}
                      {p.open ? (
                        <>
                          {" "}
                          <div className="ptc-b" id={p.bid} role="region" aria-labelledby={p.hid}>
                            {" "}
                            <dl className="ptc-d">
                              {" "}
                              {(p.parts || []).map((d: any, d_i: number) => (
                                <React.Fragment key={d_i}>
                                  {" "}
                                  <div className={d.cls}>
                                    {" "}
                                    <dt>
                                      {d.label}
                                    </dt>
                                    {" "}
                                    <dd>
                                      {d.text}
                                    </dd>
                                    {" "}
                                  </div>
                                  {" "}
                                </React.Fragment>
                              ))}
                              {" "}
                            </dl>
                            {" "}
                            {p.draft ? (
                              <>
                                {" "}
                                <p className="body-sm ptc-warn">
                                  {p.warn}
                                </p>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            <div style={{"display":"flex","gap":"var(--space-sm)"}}>
                              {p.editBtn}
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                    </article>
                    {" "}
                  </React.Fragment>
                ))}
                {" "}
              </div>
              {" "}
            </section>
            {" "}
          </div>
          {" "}{v.editor}{" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
