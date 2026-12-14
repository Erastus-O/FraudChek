// The held payments every screen works from. One list, so the queue, the payment
// review and the reports always describe the same cases.

export interface Case {
  id: string;
  sender: string;
  senderAcct: string;
  amt: number;
  payee: string;
  acct: string;
  reason: string;
  /** Risk as a percentage, 0 to 100. */
  risk: number;
  /** AI confidence as a percentage, or null when it's unavailable. */
  conf: number | null;
  /** Due time, "HH:MM" GMT. */
  due: string;
  /** Minutes until due. */
  mins: number;
  /** Who has the case claimed in the sample data, if anyone. */
  by: string | null;
  /** Release was already requested and is waiting for the payment service. */
  pending: boolean;
}

const ROWS: [string, string, string, number, string, string, string, number, number | null, string, number, string | null, boolean?][] = [
  ['PAY-10459', 'Arbour Lettings Ltd', '5186', 50000, 'Arbour Properties Mgt', '4352', 'Payment velocity', 50, 64, '14:38', 22, null],
  ['PAY-10471', 'Halden Freight plc', '2290', 43546, 'Kestrel Imports Ltd', '0937', 'New beneficiary', 75, 74, '14:45', 29, 'Tomasz Nowak'],
  ['PAY-10466', 'R. Adeyemi', '7731', 640, 'M. Ferreira', '4821', 'New beneficiary', 25, 69, '15:05', 49, null],
  ['PAY-10474', 'Coastline Dental', '3307', 8120, 'Brightwave Supplies', '6610', 'Payee details changed', 58, 71, '15:12', 56, null],
  ['PAY-10477', 'S. Patel', '1044', 1200, 'J. Okoro', '4821', 'Payee details changed', 68, null, '15:20', 64, null],
  ['PAY-10479', 'G. Whitman', '8812', 2950, 'Northern Crypto Ltd', '1186', 'Crypto exchange', 92, 81, '15:31', 75, 'Tomasz Nowak'],
  ['PAY-10450', 'L. Moreau', '6620', 25546, 'Coinflow Exchange', '7720', 'Crypto exchange', 100, 62, '15:40', 84, 'You', true],
  ['PAY-10481', 'Henry Ashford', '4561', 3400, 'Dockside Motors', '2209', 'Payment velocity', 44, 58, '15:48', 92, null],
  ['PAY-10482', 'Daniel Whitmore', '4417', 4850, 'Northgate Trade Supplies Ltd', '4821', 'Unusual amount', 82, 87, '16:00', 104, null],
  ['PAY-10485', 'Chloe Sinclair', '9034', 760, 'Seaside Lettings', '5521', 'New beneficiary', 31, 66, '16:15', 119, null],
  ['PAY-10486', 'Marina Bay Cafe', '2718', 12900, 'Harbour View Foods', '8840', 'Unusual amount', 63, 77, '16:30', 134, null],
  ['PAY-10488', 'E. Rivers', '6403', 1990, 'Lakeside Pier Ltd', '3391', 'Payment velocity', 39, 55, '16:45', 149, null],
];

export const CASES: Case[] = ROWS.map(([id, sender, senderAcct, amt, payee, acct, reason, risk, conf, due, mins, by, pending]) => ({
  id, sender, senderAcct, amt, payee, acct, reason, risk, conf, due, mins, by, pending: !!pending,
}));

/** The case the design canvas was drawn around; used when a link names no case. */
export const DEFAULT_CASE_ID = 'PAY-10482';

export function getCase(id?: string | null): Case {
  return CASES.find((c) => c.id === id) || CASES.find((c) => c.id === DEFAULT_CASE_ID)!;
}

export const gbp = (v: number) => 'GBP ' + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const pounds = (v: number) => '£' + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Fits a KPI tile: £4,850, £12.9k, £50k. */
export const poundsShort = (v: number) => (v >= 10000 ? '£' + (Math.round(v / 100) / 10).toLocaleString('en-GB') + 'k' : '£' + Math.round(v).toLocaleString('en-GB'));

/** A stable number from a case id, so derived sample details stay the same on every visit. */
function seed(id: string) {
  return Number(id.replace(/\D/g, '')) || 0;
}

/** Details the payment review shows that the queue doesn't carry. PAY-10482 keeps the values from the design. */
export function caseDetails(c: Case) {
  const n = seed(c.id);
  const original = c.id === DEFAULT_CASE_ID;
  const median = original ? 758 : Math.max(40, Math.round(c.amt / (2.2 + (n % 5) * 0.9)));
  return {
    reference: original ? 'INV 2291' : 'INV ' + (1000 + ((n * 37) % 9000)),
    caseRef: original ? 'CASE-20481' : 'CASE-' + (20000 + ((n * 13) % 1000)),
    balanceAfter: original ? 212.18 : Math.round(((n * 7919) % 900000) / 100 + 25) + 0.42,
    riskScore: Math.min(1000, Math.round(c.risk * 11.12)),
    confWord: c.conf == null ? 'Unavailable' : c.conf >= 80 ? 'High' : c.conf >= 65 ? 'Moderate' : 'Low',
    median,
    multiple: Math.round((c.amt / median) * 10) / 10,
    sortCode: original ? '20-41-77' : ['04-00-75', '30-96-26', '60-83-71', '11-01-04'][n % 4],
    fullAcct: original ? '31964821' : String(10000000 + ((n * 4241) % 8999)).slice(0, 4) + c.acct,
    related: CASES.filter((o) => o.acct === c.acct && o.id !== c.id),
  };
}
