// What the analyst has done in this browser: cases claimed, decisions made and the
// audit events they leave. Kept in localStorage so it survives moving between screens
// and reloading. "Reset demo data" in the prototype tools clears it.

export type Outcome = 'accepted' | 'pending' | 'released' | 'failed' | 'unknown' | 'referred';

export interface Decision {
  outcome: Outcome;
  reason?: string;
  note?: string;
  at: string;
}

export interface AuditEvent {
  at: string;
  caseId: string;
  who: string;
  action: string;
  ev: string;
}

interface State {
  claimed: Record<string, true>;
  decisions: Record<string, Decision>;
  audit: AuditEvent[];
  /** A message for the queue to show once, after a decision. */
  flash: string;
}

const KEY = 'fc.store.v1';
export const ME = 'Tomas Nunez';

const empty = (): State => ({ claimed: {}, decisions: {}, audit: [], flash: '' });

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? Object.assign(empty(), JSON.parse(raw)) : empty();
  } catch {
    return empty();
  }
}

let state = load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked: keep working in memory */
  }
}

export const getState = (): Readonly<State> => state;

/** "14 Dec 14:23:05", the format the audit report uses. */
export function stamp(d = new Date()) {
  const p = (x: number) => String(x).padStart(2, '0');
  return d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'short' }) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
}

export function clock(d = new Date()) {
  const p = (x: number) => String(x).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes());
}

function log(caseId: string, action: string, ev = 'EV-' + (88000 + Math.floor(Math.random() * 999))) {
  state.audit = [{ at: stamp(), caseId, who: ME, action, ev }, ...state.audit].slice(0, 200);
}

export function claim(ids: string[]) {
  ids.forEach((id) => {
    if (!state.claimed[id]) {
      state.claimed[id] = true;
      log(id, 'Claimed case');
    }
  });
  save();
}

export function opened(id: string) {
  log(id, 'Opened case');
  save();
}

export function addNote(id: string) {
  log(id, 'Added note');
  save();
}

const ACTIONS: Record<Outcome, string> = {
  accepted: 'Accepted AI recommendation, kept held',
  pending: 'Overrode and requested release',
  released: 'Release confirmed by payment service',
  failed: 'Release failed, payment still held',
  unknown: 'Release status unknown, reconciling',
  referred: 'Referred to supervisor',
};

const FLASH: Record<Outcome, string> = {
  accepted: 'kept held and referred for investigation.',
  pending: 'release requested. Waiting for the payment service.',
  released: 'released.',
  failed: 'release failed. The payment is still held.',
  unknown: 'release status is being confirmed.',
  referred: 'referred to a supervisor.',
};

export function decide(id: string, outcome: Outcome, reason?: string, note?: string) {
  const prev = state.decisions[id];
  if (prev && prev.outcome === outcome) return;
  state.decisions[id] = { outcome, reason: reason ?? prev?.reason, note: note ?? prev?.note, at: stamp() };
  log(id, ACTIONS[outcome]);
  state.flash = id + ' ' + FLASH[outcome];
  save();
}

/** Returns the queue's one-off message and clears it. */
export function takeFlash() {
  const f = state.flash;
  if (f) {
    state.flash = '';
    save();
  }
  return f;
}

/** Whether a case has left the queue: decided, and not waiting on the payment service. */
export function isClosed(id: string) {
  const d = state.decisions[id];
  return !!d && d.outcome !== 'pending' && d.outcome !== 'unknown';
}

export function reset() {
  state = empty();
  save();
}
