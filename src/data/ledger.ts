export type LedgerEntry = { date: string; title: string; detail: string };
export type SealedBlock = LedgerEntry & { hash: string };

export const GENESIS = '0'.repeat(64);

/** The exact bytes that get hashed. Server and browser must agree on this. */
export function preimage(prev: string, e: LedgerEntry): string {
  return [prev, e.date, e.title, e.detail].join('\n');
}

/** Oldest first. Append only: every hash below depends on the ones above it. */
export const ledger: LedgerEntry[] = [
  {
    date: '2025-02',
    title: 'First contest, first finding',
    detail: 'THORWallet on Code4rena. 1 High, 3rd place. It went to my head.',
  },
  {
    date: '2025-04',
    title: 'Two Highs in a math library',
    detail:
      'Forte Float128 on Code4rena. 2 High, 18th place. It was very sure about the logarithm of zero.',
  },
  {
    date: '2025-05',
    title: 'Virtuals Protocol',
    detail: 'Burned tokens that refused to die. 1 Medium on Code4rena.',
  },
  {
    date: '2026-08',
    title: 'K2 report published',
    detail:
      'Rust lending on Stellar. 1 High on Code4rena. The borrower was also the liquidator.',
  },
  {
    date: '2026-09',
    title: 'Metric report published',
    detail: 'A rounding error with consequences. 1 Medium on Sherlock.',
  },
  {
    date: '2026-10',
    title: 'ENS results published',
    detail:
      'ENS on Immunefi. 1 Medium, credited as a duplicate. Somebody else was awake too.',
  },
  {
    date: '2026-10',
    title: 'Flipper EVM Wallet goes open source',
    detail: 'A crypto wallet on a gadget with a dolphin in it. Testnet only.',
  },
  {
    date: '2026-11',
    title: 'Thesis defended',
    detail:
      "Bachelor's in Informatics, New Bulgarian University. CG-HD catches AI making things up.",
  },
  {
    date: '2026-12',
    title: 'Started mentoring',
    detail: 'Teaching a junior researcher to trust no contract.',
  },
];
