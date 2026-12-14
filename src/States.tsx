/** Index of every screen and review-screen state from the design canvas, so each one can be opened directly. */
const REVIEW_STATES: Array<[string, string]> = [
  ['Live case', ''],
  ['Loading', 'scenario=Loading'],
  ['Accept: inline confirmation', 'start=accept-confirm'],
  ['Accept: decision recorded, referral created', 'start=accepted-created'],
  ['Override: validation errors', 'start=override-invalid'],
  ['Override: confirmation', 'start=override-confirm'],
  ['Submitting decision', 'start=submitting'],
  ['Override recorded, release pending', 'start=pending'],
  ['Release confirmed', 'start=released'],
  ['Release failed, payment held', 'start=failed'],
  ['Release status unknown', 'start=unknown'],
  ['Referred to supervisor', 'start=referred'],
  ['Stale evidence: confirmation blocked', 'scenario=Stale%20evidence&start=accept-choose'],
  ['Confidence unavailable', 'scenario=Confidence%20unavailable'],
  ['Missing evidence: release blocked', 'scenario=Missing%20evidence'],
  ['Override not permitted (over limit)', 'scenario=Override%20not%20permitted'],
  ['Read-only: another analyst', 'scenario=Read-only%20(another%20analyst)'],
  ['Resolved: read-only history', 'scenario=Resolved'],
  ['Release fails (outcome setting)', 'releaseOutcome=Fails'],
  ['Release status unknown (outcome setting)', 'releaseOutcome=Status%20unknown'],
];

const SCREENS: Array<[string, string, string]> = [
  ['Case review', '#/cases', 'Entry screen: the queue of held payments.'],
  ['Case review: loading', '#/cases?state=Loading', ''],
  ['Case review: no cases', '#/cases?state=No%20cases', ''],
  ['Case review: couldn’t load', '#/cases?state=Couldn%E2%80%99t%20load', ''],
  ['Fraud patterns', '#/patterns', 'Analytics: patterns, flags over time, top reasons.'],
  ['Chekr', '#/chekr', 'The AI agent: confidence over time and fraud pattern types.'],
  ['Reports', '#/reports', 'Report library and scheduled reports.'],
];

export default function States({ theme }: { theme: string }) {
  return (
    <main className="states" data-theme={theme === 'Dark' ? 'dark' : 'light'}>
      <h1>Fraud Chek screens</h1>
      <p>Every screen and state from the design canvas. All numbers are sample data.</p>
      <h2>Screens</h2>
      <ul>
        {SCREENS.map(([label, href, note]) => (
          <li key={href}><a href={href}>{label}</a>{note ? <span> {note}</span> : null}</li>
        ))}
      </ul>
      <h2>Payment review states</h2>
      <ul>
        {REVIEW_STATES.map(([label, q]) => (
          <li key={label}><a href={'#/review' + (q ? '?' + q : '')}>{label}</a></li>
        ))}
      </ul>
    </main>
  );
}
