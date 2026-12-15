// @ts-nocheck
// Generated from the Fraud Chek design canvas (Reports.dc.html). Logic is kept as designed;
// the markup was converted from the canvas template to JSX.
import React from 'react';
import ReactDOM from 'react-dom';
import { NokGrid } from '../nokgrid';
import { sx } from '../lib/sx';
import TopNav from '../components/TopNav';
import { getCase, pounds } from '../lib/cases';
import { getState, ME } from '../lib/store';

const css = "body{margin:0}\na{color:var(--color-text-primary);text-decoration-color:var(--color-primary);text-underline-offset:3px;transition:text-decoration-color var(--duration-fast) var(--ease-standard)}a:hover{text-decoration-thickness:2px}\nbutton:focus-visible,a:focus-visible{outline:var(--fc-ring-width) solid var(--color-primary);outline-offset:2px}\n.t{border-collapse:separate;border-spacing:0;overflow:clip;width:100%;min-width:760px}\n.t th,.t td{text-align:left;vertical-align:top;padding:var(--space-sm) var(--space-md);border-bottom:var(--fc-hairline) solid var(--color-border-subtle);font-size: var(--text-small);line-height: var(--leading-small)}\n\n.rgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-lg)}\n@media (max-width: 1200px){.rgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.rc{display:flex;flex-direction:column;gap:var(--space-sm);padding:var(--nok-spacing-component-xl,24px);background:var(--nok-color-background-surface,#fff);border:1px solid var(--nok-color-border-default);border-radius:var(--nok-spacing-radius-lg,8px);min-width:0}\n.rc-t{margin:0;font-family:var(--font-display);font-size:14px;line-height:20px;font-weight:600}\n.rc-d{margin:0;font-size:14px;line-height:20px;color:var(--nok-color-text-secondary)}\n.rc-m{margin:var(--space-xs) 0 var(--space-sm);display:grid;grid-template-columns:auto 1fr;gap:var(--space-md)}\n.rc-m dt{font-size:12px;line-height:16px;color:var(--nok-color-text-secondary)}\n.rc-m dd{margin:2px 0 0;font-size:14px;line-height:20px;font-weight:500;font-variant-numeric:tabular-nums}\n.rp .fp{width:760px}\n.rp-t{width:100%;border-collapse:collapse;font-size:13px;line-height:18px}\n.rp-t th,.rp-t td{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid var(--nok-color-border-default)}\n.rp-t th{font-weight:600;color:var(--nok-color-text-secondary);background:color-mix(in srgb,var(--nok-color-background-sunken) 55%,var(--nok-color-background-surface,#fff))}\n.rp-t td.n,.rp-t th.n{text-align:right;font-variant-numeric:tabular-nums}\n.rp-sum{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-md)}\n.rp-sum div{padding:12px;border:1px solid var(--nok-color-border-default);border-radius:var(--nok-spacing-radius-md,6px)}\n.rp-sum dt{font-size:12px;color:var(--nok-color-text-secondary)}\n.rp-sum dd{margin:2px 0 0;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums}\n.rp-note{margin:0;font-size:12px;line-height:16px;color:var(--nok-color-text-secondary)}\n.sc1{width:260px!important;flex:none}.sc2{width:150px!important;flex:none}.sc3{width:200px!important;flex:none}.sc4{width:170px!important;flex:none}.sc5{width:120px!important;flex:none}.sc6{width:110px!important;flex:none}\n.rp-t td:first-child,.rp-t th:first-child{white-space:nowrap}\n.cal-wrap{position:relative;flex:none}\n.cal-btn{gap:8px}\n.cal-btn .cal-sub{font-weight:400;color:var(--nok-color-text-secondary)}\n.cal-pop{position:absolute;right:0;top:calc(100% + 8px);z-index:40;width:340px;max-width:calc(100vw - 40px);box-sizing:border-box;display:flex;flex-direction:column;gap:14px;padding:20px;background:var(--nok-color-background-surface,#fff);border:1px solid var(--nok-color-border-default);border-radius:20px;box-shadow:0 16px 40px rgba(20,20,20,.12)}\n.cal-h{margin:0;font-weight:500;font-size:14px}\n.cal-chips{display:flex;flex-wrap:wrap;gap:8px}\n.cal-custom{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.cal-foot{display:flex;justify-content:flex-end;align-items:center;gap:8px}\n.cal-cancel{all:unset;cursor:pointer;padding:0 12px;min-height:32px;border-radius:999px;font-weight:500;font-size:13px;color:var(--nok-color-text-secondary)}\n.cal-cancel:hover{background:var(--nok-color-background-overlay)}\n.cal-cancel:focus-visible{outline:2px solid var(--nok-color-border-focus)}\n@media (max-width:700px){.cal-btn .cal-sub{display:none}}";

class ReportsLogic extends React.Component<any, any> {
  constructor(props) {
    super(props);
    this.state = { period: 'month', cat: 'All', open: null, toast: '', paused: {}, calOpen: false, calDraft: null, cFrom: '', cTo: '' };
  }
  componentDidMount() {
    // close the calendar filter on a click outside it or on Escape
    this._out = (e) => { if (this.state.calOpen && !(e.target.closest && e.target.closest('.cal-wrap'))) this.setState({ calOpen: false, calDraft: null }); };
    this._esc = (e) => { if (e.key === 'Escape' && this.state.calOpen) this.setState({ calOpen: false, calDraft: null }); };
    document.addEventListener('mousedown', this._out); document.addEventListener('keydown', this._esc);
  }
  componentWillUnmount() { clearTimeout(this._t); document.removeEventListener('mousedown', this._out); document.removeEventListener('keydown', this._esc); }
  say(t) { clearTimeout(this._t); this.setState({ toast: t }); this._t = setTimeout(() => this.setState({ toast: '' }), 6000); }
  renderVals() {
    const h = React.createElement, st = this.state, set = (o) => this.setState(o), N = NokGrid || {};
    const PER = {
      today: { tab: 'Today', words: 'today', range: '14 Dec 2026, 00:00 to 14:00 GMT', held: 38, prot: 162410, fraud: 9, ov: 19, hours: 15, analysts: 6 },
      week: { tab: '7 days', words: 'last 7 days', range: '8 to 14 Dec 2026', held: 251, prot: 1086200, fraud: 61, ov: 17, hours: 168, analysts: 9 },
      month: { tab: '1 month', words: 'last month', range: '15 Nov to 14 Dec 2026', held: 946, prot: 4118900, fraud: 212, ov: 18, hours: 720, analysts: 9 },
      year: { tab: 'Yearly', words: 'last 12 months', range: '15 Dec 2025 to 14 Dec 2026', held: 11512, prot: 50110400, fraud: 2579, ov: 18, hours: 8760, analysts: 11 }
    };
    // Custom range: figures scale from the one-month numbers by the number of days chosen.
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dfmt = (iso, yr) => { const [y, m, d] = iso.split('-').map(Number); return d + ' ' + MON[m - 1] + (yr ? ' ' + y : ''); };
    const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5) + 1;
    if (st.cFrom && st.cTo) {
      const n = days(st.cFrom, st.cTo), k = n / 30, M = PER.month;
      PER.custom = { tab: 'Custom range', words: dfmt(st.cFrom) + ' to ' + dfmt(st.cTo), range: dfmt(st.cFrom, true) + ' to ' + dfmt(st.cTo, true),
        held: Math.max(1, Math.round(M.held * k)), prot: Math.round(M.prot * k / 10) * 10, fraud: Math.round(M.fraud * k), ov: 18, hours: 24 * n, analysts: n < 2 ? 6 : 9 };
    }
    const pk = ['today', 'week', 'month', 'year'], P = PER[st.period] || PER.month;
    const gbp = (v) => '£' + Math.round(v).toLocaleString('en-GB'), num = (v) => Math.round(v).toLocaleString('en-GB');
    const decided = Math.round(P.held * 0.84);
    const REPORTS = [
      { id: 'held', name: 'Held payments', cat: 'Operations', who: 'Team leads', rows: P.held,
        desc: 'Every payment Chekr held, with the amount, top reason, risk, the analyst’s decision and where the payment is now.',
        sum: [['Held', num(P.held)], ['Decided', num(decided)], ['Still open', num(P.held - decided)]],
        cols: ['Case', 'Held at', 'Amount', 'Reason', 'Risk', 'Decision', 'Status'], num: [2, 4],
        data: [['PAY-10482', '14 Dec 14:01', '£4,850.00', 'Unusual amount', '82%', 'Not decided', 'Held'], ['PAY-10479', '14 Dec 13:52', '£2,950.00', 'Crypto exchange', '92%', 'Accepted', 'Referred'], ['PAY-10450', '14 Dec 13:40', '£25,546.00', 'Crypto exchange', '100%', 'Overridden', 'Release pending'], ['PAY-10471', '14 Dec 13:31', '£43,546.00', 'New beneficiary', '75%', 'Not decided', 'Held'], ['PAY-10466', '14 Dec 13:05', '£640.00', 'New beneficiary', '25%', 'Accepted', 'Referred']] },
      { id: 'decisions', name: 'Decisions and overrides', cat: 'Operations', who: 'Team leads, quality checks', rows: decided,
        desc: 'Accepted and overridden AI recommendations, with the reason code and note for every payment an analyst released.',
        sum: [['Decided', num(decided)], ['Accepted', num(decided * (1 - P.ov / 100))], ['Overridden', P.ov + '%']],
        cols: ['Case', 'Analyst', 'Decision', 'Reason code', 'Note', 'Decided at'], num: [],
        data: [['PAY-10450', 'L. Moreau', 'Override and release', 'Customer verified by phone', 'Called the number on file. Customer confirmed the exchange account is theirs.', '14 Dec 13:58'], ['PAY-10479', 'Tomasz Nowak', 'Accept', 'n/a', 'Matches crypto payee pattern. Referred.', '14 Dec 13:55'], ['PAY-10466', 'Tomas Nunez', 'Accept', 'n/a', 'Third payment to ending 4821 today.', '14 Dec 13:20'], ['PAY-10441', 'Priya Shah', 'Override and release', 'Known regular payee', 'Same payee monthly since 2021.', '14 Dec 12:47'], ['PAY-10437', 'Tomas Nunez', 'Accept', 'n/a', 'New payee, amount 9× usual.', '14 Dec 12:31']] },
      { id: 'workload', name: 'Analyst workload and time to decision', cat: 'Operations', who: 'Team leads', rows: P.analysts,
        desc: 'Cases decided per analyst, median time to decision, and cases that went past their due time.',
        sum: [['Analysts', num(P.analysts)], ['Median time', st.period === 'today' ? '6m 12s' : '6m 51s'], ['Past due', st.period === 'today' ? '1' : st.period === 'week' ? '7' : num(23 * P.held / 946)]],
        cols: ['Analyst', 'Cases decided', 'Median time', 'Past due'], num: [1, 2, 3],
        data: [['Tomas Nunez', '8', '5m 40s', '0'], ['Tomasz Nowak', '7', '6m 05s', '0'], ['Priya Shah', '6', '7m 22s', '1'], ['L. Moreau', '5', '6m 48s', '0'], ['A. Okafor', '4', '8m 10s', '0']] },
      { id: 'chekr', name: 'Chekr performance', cat: 'Chekr', who: 'Fraud operations, model risk', rows: P.hours,
        desc: 'Hourly AI confidence, how often analysts agreed with Chekr, and false alarms by pattern type.',
        sum: [['Average confidence', '77%'], ['Analysts agreed', (100 - P.ov) + '%'], ['Lowest hour', '69% (02:00)']],
        cols: ['Hour', 'Payments checked', 'Flags', 'Average confidence', 'Analysts agreed'], num: [1, 2, 3, 4],
        data: [['14:00', '312', '3', '79%', '100%'], ['13:00', '398', '5', '81%', '80%'], ['12:00', '421', '4', '82%', '75%'], ['11:00', '377', '3', '80%', '100%'], ['10:00', '355', '6', '78%', '83%']] },
      { id: 'patterns', name: 'Fraud pattern types', cat: 'Chekr', who: 'Fraud operations', rows: 4,
        desc: 'Open and closed cases for each pattern type, how often they were overridden, and drafts Chekr can’t use yet.',
        sum: [['Pattern types', '4'], ['In use by Chekr', '3'], ['Drafts', '1']],
        cols: ['Pattern', 'Status', 'Open cases', 'Closed', 'Overridden'], num: [2, 3, 4],
        data: [['Possible mule account', 'In use', '3', '41', '6%'], ['Crypto payees', 'In use', '2', '57', '12%'], ['Signal check: payment velocity', 'In use', '3', '88', '48%'], ['Payee name mismatch', 'Draft, missing “why”', '0', '0', 'n/a']] },
      { id: 'outcomes', name: 'Fraud confirmed and money protected', cat: 'Compliance', who: 'Compliance, finance', rows: P.fraud,
        desc: 'Held payments later confirmed as fraud, the money kept safe by holding them, and any losses that still got through.',
        sum: [['Confirmed fraud', num(P.fraud)], ['Money protected', gbp(P.prot)], ['Losses after release', st.period === 'today' ? '£0' : st.period === 'week' ? '£3,120' : gbp(11480 * P.held / 946)]],
        cols: ['Case', 'Pattern', 'Amount held', 'Outcome', 'Money protected'], num: [2, 4],
        data: [['PAY-10392', 'Possible mule account', '£6,200.00', 'Fraud confirmed', '£6,200.00'], ['PAY-10388', 'Crypto payees', '£18,000.00', 'Fraud confirmed', '£18,000.00'], ['PAY-10371', 'None', '£2,400.00', 'Fraud confirmed', '£2,400.00'], ['PAY-10360', 'Signal check: payment velocity', '£950.00', 'Fraud confirmed', '£950.00'], ['PAY-10344', 'Crypto payees', '£7,750.00', 'Released, later fraud', '£0.00']] },
      { id: 'audit', name: 'Audit trail', cat: 'Compliance', who: 'Compliance, complaints', rows: decided * 3,
        desc: 'Every action on every case: who did it, when, their note, and the evidence version they reviewed.',
        sum: [['Actions logged', num(decided * 3)], ['Decisions', num(decided)], ['Notes added', num(decided * 1.2)]],
        cols: ['Time', 'Case', 'Who', 'Action', 'Evidence version'], num: [],
        data: [['14 Dec 14:02:07', 'PAY-10482', 'Tomas Nunez', 'Opened case', 'EV-88213'], ['14 Dec 13:58:40', 'PAY-10450', 'L. Moreau', 'Overrode and released', 'EV-88190'], ['14 Dec 13:58:12', 'PAY-10450', 'L. Moreau', 'Added note', 'EV-88190'], ['14 Dec 13:55:03', 'PAY-10479', 'Tomasz Nowak', 'Accepted, referred', 'EV-88184'], ['14 Dec 13:20:51', 'PAY-10466', 'Tomas Nunez', 'Accepted, referred', 'EV-88152']] }
    ];
    // What you did in this browser (see lib/store.ts) leads each live report.
    const mine = getState();
    const DEC = { accepted: ['Accepted', 'Referred'], pending: ['Overridden', 'Release pending'], released: ['Overridden', 'Released'], failed: ['Overridden', 'Release failed'], unknown: ['Overridden', 'Release pending'], referred: ['Escalated', 'Held'] };
    const RC = { known: 'Known legitimate activity', verified: 'Customer verified', data: 'Incorrect source data', context: 'Contextual evidence', other: 'Other' };
    const byId = (id) => REPORTS.find((r) => r.id === id);
    Object.keys(mine.decisions).forEach((cid) => {
      const d = mine.decisions[cid], c = getCase(cid), [dw, sw] = DEC[d.outcome];
      const held = byId('held'), row = held.data.find((r) => r[0] === cid);
      if (row) { row[5] = dw; row[6] = sw; } else held.data.unshift([cid, '14 Dec ' + c.due, pounds(c.amt), c.reason, c.risk + '%', dw, sw]);
      const decs = byId('decisions');
      decs.data = decs.data.filter((r) => r[0] !== cid);
      decs.data.unshift([cid, ME, d.outcome === 'accepted' ? 'Accept' : d.outcome === 'referred' ? 'Refer to supervisor' : 'Override and release', d.outcome === 'accepted' || d.outcome === 'referred' ? 'n/a' : (RC[d.reason] || 'n/a'), d.note || '–', d.at.replace(/:\d\d$/, '')]);
    });
    byId('audit').data = mine.audit.map((e) => [e.at, e.caseId, e.who, e.action, e.ev]).concat(byId('audit').data);
    const csv = (r) => {
      const lines = [r.cols].concat(r.data);
      try { const blob = new Blob([lines.map((l) => l.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = r.id + '-' + st.period + '.csv'; a.click(); } catch (e) {}
      this.say(r.name + ' (' + P.words + ') downloaded.');
    };
    const CATS = ['All', 'Operations', 'Chekr', 'Compliance'];
    const shown = REPORTS.filter((r) => st.cat === 'All' || r.cat === st.cat);
    const reports = shown.map((r) => ({
      hid: 'rp-' + r.id, name: r.name, cat: r.cat, desc: r.desc, who: r.who, rows: num(r.rows),
      viewBtn: N.Button ? h(N.Button, { variant: 'primary', size: 'sm', onClick: () => set({ open: r.id }), 'aria-label': 'View ' + r.name }, 'View report') : null,
      dlBtn: N.Button ? h(N.Button, { variant: 'tertiary', size: 'sm', icon: 'Download', iconPosition: 'left', onClick: () => csv(r), 'aria-label': 'Download ' + r.name + ' as CSV' }, 'Download CSV') : null
    }));
    // Calendar filter: presets plus a custom From/To range, applied with "Apply".
    const DMIN = '2025-12-15', DMAX = '2026-12-14';
    const dr = st.calDraft || { period: st.period, from: st.cFrom, to: st.cTo };
    const setDr = (o) => set({ calDraft: Object.assign({}, dr, o) });
    const isCustom = dr.period === 'custom';
    const calErr = isCustom && dr.from && dr.to && dr.from > dr.to ? 'The start date must be on or before the end date.' : '';
    const calOk = !isCustom || (!!dr.from && !!dr.to && !calErr);
    const calApply = () => { if (!calOk) return; set(isCustom ? { period: 'custom', cFrom: dr.from, cTo: dr.to, calOpen: false, calDraft: null } : { period: dr.period, calOpen: false, calDraft: null }); };
    const calIcon = h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
      h('rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }), h('path', { d: 'M16 2v4M8 2v4M3 10h18' }));
    const periodTabs = h('div', { className: 'cal-wrap' },
      h('button', { type: 'button', className: 'fp-tbtn cal-btn', 'aria-haspopup': 'dialog', 'aria-expanded': st.calOpen ? 'true' : 'false', onClick: () => set({ calOpen: !st.calOpen, calDraft: null }) },
        calIcon, h('span', null, st.period === 'custom' ? P.words : P.tab), h('span', { className: 'cal-sub' }, P.range)),
      st.calOpen ? h('div', { className: 'cal-pop', role: 'dialog', 'aria-label': 'Report period' },
        h('p', { className: 'cal-h' }, 'Report period'),
        h('div', { className: 'cal-chips' }, pk.map((k) => h('button', { key: k, type: 'button', className: 'fp-pill' + (dr.period === k ? ' on' : ''), 'aria-pressed': dr.period === k ? 'true' : 'false', onClick: () => setDr({ period: k }) }, PER[k].tab)),
          h('button', { type: 'button', className: 'fp-pill' + (isCustom ? ' on' : ''), 'aria-pressed': isCustom ? 'true' : 'false', onClick: () => setDr({ period: 'custom', from: dr.from || '2026-11-15', to: dr.to || DMAX }) }, 'Custom range')),
        isCustom ? h('div', { className: 'cal-custom' },
          h('label', { className: 'fp-in' }, h('span', null, 'From'), h('input', { type: 'date', value: dr.from, min: DMIN, max: DMAX, onChange: (e) => setDr({ from: e.target.value }) })),
          h('label', { className: 'fp-in' }, h('span', null, 'To'), h('input', { type: 'date', value: dr.to, min: DMIN, max: DMAX, onChange: (e) => setDr({ to: e.target.value }) }))) : null,
        calErr ? h('p', { className: 'fp-err', role: 'alert' }, calErr) : null,
        h('div', { className: 'cal-foot' },
          h('button', { type: 'button', className: 'cal-cancel', onClick: () => set({ calOpen: false, calDraft: null }) }, 'Cancel'),
          N.Button ? h(N.Button, { variant: 'primary', size: 'sm', state: calOk ? 'default' : 'disabled', onClick: calApply }, 'Apply') : null)) : null);
    const catTabs = N.TabGroup ? h(N.TabGroup, { width: 'intrinsic', activeIndex: CATS.indexOf(st.cat), onActiveIndexChange: (i) => set({ cat: CATS[i] }), 'aria-label': 'Report type' }, CATS.map((c) => h(N.Tab, { key: c, label: c, size: 'small' }))) : null;
    // ---------- scheduled reports ----------
    const SCHED = [
      ['s1', 'Held payments, daily', 'Every day, 07:00', 'Team leads inbox', 'Tomorrow, 07:00'],
      ['s2', 'Chekr performance, weekly', 'Mondays, 08:00', 'Fraud ops and model risk', 'Mon 21 Dec, 08:00'],
      ['s3', 'Audit trail, monthly', '1st of the month, 06:00', 'Compliance inbox', '1 Jan, 06:00']
    ];
    const W = [0, 130, 180, 130, 110, 110];
    const ws = (i) => W[i] ? { width: W[i], flex: 'none' } : { flex: '1 1 0', minWidth: 200 };
    const cell = (i, props) => h(N.TableCell, Object.assign({ key: i, style: ws(i) }, props));
    const schedTable = N.Table && N.TableRow ? h(N.Table, { density: 'comfortable', variant: 'dividers',
      header: h(N.TableRow, null, ['Report', 'Runs', 'Sent to', 'Next run', 'Status', ''].map((l, i) => h(N.TableHeaderCell, { key: i, label: l, style: ws(i) }))) },
      SCHED.map(([id, name, runs, to, next]) => { const p = !!st.paused[id]; return h(N.TableRow, { key: id },
        cell(0, { value: name }), cell(1, { value: runs }), cell(2, { value: to }), cell(3, { value: p ? 'Paused' : next }),
        cell(4, { columnType: 'status', badgeLabel: p ? 'Paused' : 'Active', badgeVariant: p ? 'neutral' : 'success', badgeAppearance: 'tinted' }),
        h('div', { key: 5, style: { width: W[5], flex: 'none', display: 'flex', alignItems: 'center', padding: '0 12px' } },
          N.Button ? h(N.Button, { variant: 'tertiary', size: 'sm', onClick: () => { set({ paused: Object.assign({}, st.paused, { [id]: !p }) }); this.say(name + (p ? ' resumed.' : ' paused. Its settings are kept.')); }, 'aria-label': (p ? 'Resume ' : 'Pause ') + name }, p ? 'Resume' : 'Pause') : null)); })) : null;
    // ---------- preview overlay ----------
    let preview = null;
    const R = REPORTS.find((r) => r.id === st.open);
    if (R) {
      const close = () => set({ open: null });
      const panel = h('div', { className: 'fp', tabIndex: -1, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'rp-title', onMouseDown: (e) => e.stopPropagation() },
        h('div', { className: 'fp-head' },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
            h('h2', { id: 'rp-title', className: 'fp-title' }, R.name),
            h('span', { className: 'rp-note', style: { fontSize: 13 } }, P.range + ' · ' + num(R.rows) + ' rows')),
          h('button', { type: 'button', className: 'fp-x', 'aria-label': 'Close report', onClick: close },
            h('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': 'true' }, h('path', { d: 'M6 6l12 12M18 6L6 18' })))),
        h('p', { className: 'rc-d' }, R.desc),
        h('dl', { className: 'rp-sum', style: { margin: 0 } }, R.sum.map(([l, v]) => h('div', { key: l }, h('dt', null, l), h('dd', null, v)))),
        h('div', { style: { overflowX: 'auto' } },
          h('table', { className: 'rp-t' },
            h('caption', { style: { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' } }, R.name + ', first 5 rows'),
            h('thead', null, h('tr', null, R.cols.map((c, i) => h('th', { key: c, scope: 'col', className: R.num.includes(i) ? 'n' : '' }, c)))),
            h('tbody', null, R.data.map((row, j) => h('tr', { key: j }, row.map((v, i) => h('td', { key: i, className: R.num.includes(i) ? 'n' : '' }, v))))))),
        h('p', { className: 'rp-note' }, 'Showing the first 5 of ' + num(R.rows) + ' rows. Download the CSV for every row. Sample data.'),
        h('div', { className: 'fp-foot' },
          h('button', { type: 'button', className: 'fp-btn2', onClick: close }, 'Close'),
          N.Button ? h(N.Button, { variant: 'primary', size: 'sm', icon: 'Download', iconPosition: 'left', onClick: () => csv(R) }, 'Download CSV') : null));
      const lockRef = (node) => { if (node) { document.body.style.overflow = 'hidden'; if (!node.__f) { node.__f = true; const x = node.querySelector('.fp'); try { x && x.focus({ preventScroll: true }); } catch (e) {} } } else { document.body.style.overflow = ''; } };
      const layer = h('div', { className: 'fp-layer rp', 'data-theme': this.props.theme === 'Dark' ? 'dark' : 'light', ref: lockRef, onMouseDown: (e) => { if (e.target === e.currentTarget) close(); }, onKeyDown: (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } } }, panel);
      const RD = ReactDOM;
      preview = RD && RD.createPortal ? h(React.Fragment, null, RD.createPortal(layer, document.body)) : layer;
    }
    return {
      themeId: this.props.theme === 'Dark' ? 'dark' : 'light', nkYes: true, nkNo: false,
      periodTabs, catTabs, reports, schedTable, preview, hasToast: !!st.toast, toast: st.toast,
      kpiLabel: 'Summary, ' + P.words,
      kHeld: num(P.held), kHeldLabel: 'Payments held',
      kProtected: gbp(P.prot), kProtectedLabel: 'Money protected',
      kFraud: num(P.fraud), kFraudLabel: 'Confirmed as fraud',
      kOverride: P.ov + '%', kOverrideLabel: 'Overridden and released'
    };
  }
}

export default class Reports extends ReportsLogic {
  static defaultProps = {"theme":"Light"};
  render() {
    const v: any = this.renderVals();
    return (
      <>
        <style>{css}</style>
      <div data-theme={v.themeId} style={{"minHeight":"100vh","display":"flex","flexDirection":"column","alignItems":"stretch","background":"var(--color-background)","color":"var(--color-text-primary)","fontFamily":"var(--font-body)","fontSize":"var(--text-body)","lineHeight":"var(--leading-body)"}}>
        {" "}
        <TopNav active="reports" />
        {" "}
        <main className="motion-rise-in fc-main">
          {" "}
          <div style={{"display":"flex","flexWrap":"wrap","alignItems":"flex-start","justifyContent":"space-between","gap":"var(--space-md)"}}>
            {" "}
            <div className="fc-ph">
              <h1 className="fc-ph-title">
                {"Reports"}
              </h1>
            </div>
            {" "}{v.periodTabs}{" "}
          </div>
          {" "}
          <div className="kpis" role="group" aria-label={v.kpiLabel}>
            {" "}
            <NokGrid.Kpi size="md" value={v.kHeld} label={v.kHeldLabel} />
            {" "}
            <NokGrid.Kpi size="md" value={v.kProtected} label={v.kProtectedLabel} />
            {" "}
            <NokGrid.Kpi size="md" value={v.kFraud} label={v.kFraudLabel} />
            {" "}
            <NokGrid.Kpi size="md" value={v.kOverride} label={v.kOverrideLabel} />
            {" "}
          </div>
          {" "}
          <section aria-labelledby="lib-h" style={{"display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
            {" "}
            <div style={{"display":"flex","flexWrap":"wrap","alignItems":"flex-end","justifyContent":"space-between","gap":"var(--space-md)"}}>
              {" "}
              <div className="fc-ph">
                <h2 id="lib-h" className="fc-ph-title">
                  {"Report library"}
                </h2>
              </div>
              {" "}<div className="fc-tabs-scroll">{v.catTabs}</div>{" "}
            </div>
            {" "}
            {v.hasToast ? (
              <>
                {" "}
                <div role="status">
                  <NokGrid.Alert className="nk-fill" variant="success" title={v.toast} />
                </div>
                {" "}
              </>
            ) : null}
            {" "}
            <div className="rgrid">
              {" "}
              {(v.reports || []).map((r: any, r_i: number) => (
                <React.Fragment key={r_i}>
                  {" "}
                  <article className="rc" aria-labelledby={r.hid}>
                    {" "}
                    <div style={{"display":"flex","alignItems":"flex-start","justifyContent":"space-between","gap":"var(--space-sm)"}}>
                      {" "}
                      <h3 id={r.hid} className="rc-t">
                        {r.name}
                      </h3>
                      {" "}
                      <NokGrid.Badge label={r.cat} variant="neutral" appearance="tinted" />
                      {" "}
                    </div>
                    {" "}
                    <p className="rc-d">
                      {r.desc}
                    </p>
                    {" "}
                    <dl className="rc-m">
                      {" "}
                      <div>
                        <dt>
                          {"Rows"}
                        </dt>
                        <dd>
                          {r.rows}
                        </dd>
                      </div>
                      {" "}
                      <div>
                        <dt>
                          {"Who uses it"}
                        </dt>
                        <dd>
                          {r.who}
                        </dd>
                      </div>
                      {" "}
                    </dl>
                    {" "}
                    <div style={{"display":"flex","flexWrap":"wrap","gap":"var(--space-sm)","marginTop":"auto"}}>
                      {r.viewBtn}{r.dlBtn}
                    </div>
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
          <section aria-labelledby="sch-h" style={{"display":"flex","flexDirection":"column","gap":"var(--space-md)"}}>
            {" "}
            <div className="fc-ph">
              <h2 id="sch-h" className="fc-ph-title">
                {"Scheduled reports"}
              </h2>
            </div>
            {" "}<div className="fc-hscroll">{v.schedTable}</div>{" "}
          </section>
          {" "}{v.preview}{" "}
        </main>
        {" "}
      </div>
      </>
    );
  }
}
