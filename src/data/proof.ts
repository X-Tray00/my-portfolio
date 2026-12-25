/**
 * Evidence for the credited findings, kept here because Code4rena is winding
 * down. Every row was checked against the published report on 2026-12-25: the
 * report ID is the section in which the handle appears. ENS is the exception,
 * there the evidence is the Immunefi leaderboard.
 */

export type Credit = {
  protocol: string; // must match AuditEntry.protocol
  reportId: string; // e.g. "H-13"
  submission?: string;
  severity: 'high' | 'medium';
  title: string;
  rank: string;
  reportUrl: string;
  /** Text of the link when it does not open a report. */
  linkLabel?: string;
  /** Independent copy on the Wayback Machine that already contains the handle. */
  archiveUrl?: string;
};

export const HANDLES = {
  code4rena: { name: 'X-Tray03', url: 'https://code4rena.com/@X-Tray03' },
  sherlock: {
    name: 'Xtray03',
    url: 'https://audits.sherlock.xyz/watson/Xtray03',
  },
  immunefi: { name: 'XTray', url: 'https://immunefi.com/profile/XTray/' },
};

export const PROFILE_ARCHIVE =
  'https://web.archive.org/web/20260818234538/https://code4rena.com/@X-Tray03';

export const CAPTURED_ON = 'December 25, 2026';

/** SHA-256 of the uncropped originals, which stay in a private archive. */
export const ORIGINALS = [
  {
    file: 'Public profile',
    sha256: '29d386c3f976eac424e3b2379a78748946ae9a9b3643a3b97c52c65c86aa0fb0',
  },
  {
    file: 'Profile with findings expanded',
    sha256: '4d05a057ea1472a58cd5013d265f8f9136bfece93cacabe4f58a1c153b114d56',
  },
];

const C4 = 'https://code4rena.com/reports/';
const LEADERBOARD =
  'https://immunefi.com/audit-competition/audit-competition-ens/leaderboard/';

export const credits: Credit[] = [
  {
    protocol: 'THORWallet',
    reportId: 'H-2',
    submission: 'S-688',
    severity: 'high',
    title: 'Transfer lock bypassed through the bridge',
    rank: '3rd',
    reportUrl: `${C4}2025-02-thorwallet`,
    archiveUrl: `https://web.archive.org/web/20260714042536/${C4}2025-02-thorwallet`,
  },
  {
    protocol: 'Forte: Float128 Solidity Library',
    reportId: 'H-03',
    submission: 'S-126',
    severity: 'high',
    title: 'Logarithm silently accepts zero and negative inputs',
    rank: '18th',
    reportUrl: `${C4}2025-04-forte-float128-solidity-library`,
    archiveUrl: `https://web.archive.org/web/20260810195432/${C4}2025-04-forte-float128-solidity-library`,
  },
  {
    protocol: 'Forte: Float128 Solidity Library',
    reportId: 'H-04',
    submission: 'S-31',
    severity: 'high',
    title: 'Equality check ignores the mantissa flag',
    rank: '18th',
    reportUrl: `${C4}2025-04-forte-float128-solidity-library`,
    archiveUrl: `https://web.archive.org/web/20260810195432/${C4}2025-04-forte-float128-solidity-library`,
  },
  {
    protocol: 'K2',
    reportId: 'H-13',
    submission: 'S-2478',
    severity: 'high',
    title: 'Self-liquidation keeps the collateral',
    rank: '68th',
    reportUrl: `${C4}2026-04-k2`,
    // The report itself has no archived copy yet; this is the results page.
    archiveUrl:
      'https://web.archive.org/web/20260829190728/https://code4rena.com/audits/2026-04-k2',
  },
  {
    protocol: 'Virtuals Protocol',
    reportId: 'M-10',
    submission: 'S-686',
    severity: 'medium',
    title: 'Burning never reduces the total supply',
    rank: '66th',
    reportUrl: `${C4}2025-04-virtuals-protocol`,
    archiveUrl: `https://web.archive.org/web/20261208060024/${C4}2025-04-virtuals-protocol`,
  },
  {
    protocol: 'Metric',
    reportId: '#3818',
    submission: '#3818',
    severity: 'medium',
    title: 'Synthetic price floored to 8 decimals',
    rank: '30th',
    reportUrl: 'https://audits.sherlock.xyz/contests/1279/voting/3818',
  },
  {
    protocol: 'ENS',
    reportId: 'dup',
    severity: 'medium',
    title: 'One Medium, credited as a duplicate',
    rank: '62nd',
    reportUrl: LEADERBOARD,
    linkLabel: 'Leaderboard',
    archiveUrl: `https://web.archive.org/web/20261122105801/${LEADERBOARD}`,
  },
];
