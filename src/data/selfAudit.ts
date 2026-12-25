import { creditedFindings } from '@/data/projects';

export type SelfFinding = {
  id: string;
  severity: 'High' | 'Medium' | 'Low' | 'Info';
  title: string;
  description: string;
  impact: string;
  fix: string;
  status: string;
};

/** The auditor audited. Jokes, but every fact in here is real. */
export const selfFindings: SelfFinding[] = [
  {
    id: 'H-01',
    severity: 'High',
    title: 'sleep() is never called',
    description:
      'The main loop should exit around midnight. At 3 AM it is still running, rethinking life choices and opening one more project.',
    impact:
      'An AI assistant, a mobile game and a crypto wallet on a Flipper Zero.',
    fix: 'Go to bed.',
    status: "Won't fix",
  },
  {
    id: 'H-02',
    severity: 'High',
    title: 'takeApart() has no access control',
    description:
      'Anything that looks complicated can trigger it. The warranty is not checked.',
    impact: `${creditedFindings} credited findings so far. Occasionally a screw is left over.`,
    fix: 'Keep away from household appliances.',
    status: 'By design',
  },
  {
    id: 'M-01',
    severity: 'Medium',
    title: 'debate() has no gas limit',
    description:
      'Takes any opinion as input and returns the opposite one. Root cause: ENTP.',
    impact: 'Short dinners are not supported.',
    fix: 'Agree and back away slowly.',
    status: 'Disputed',
  },
  {
    id: 'L-01',
    severity: 'Low',
    title: 'Unexpected external calls to philosophy',
    description:
      'A conversation about databases can jump to psychology or philosophy without a warning.',
    impact: 'You asked about an index and now you doubt free will.',
    fix: 'Stick to yes or no questions.',
    status: 'Acknowledged',
  },
  {
    id: 'I-01',
    severity: 'Info',
    title: 'Scope creep in education',
    description:
      "Defended a bachelor's thesis on November 27, 2026 with a master's already running.",
    impact: 'More homework, voluntarily.',
    fix: 'None. The auditor is enrolled too.',
    status: 'Too late',
  },
  {
    id: 'I-02',
    severity: 'Info',
    title: 'Centralization risk',
    description: 'One owner, no multisig, no backup.',
    impact: 'When Trayan is on holiday, so is the whole protocol.',
    fix: 'Deploy a second Trayan.',
    status: 'Out of budget',
  },
];
