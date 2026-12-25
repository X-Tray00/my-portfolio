'use client';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import Collapse from '@/components/ui/Collapse';
import ProtocolCoin from '@/components/ui/ProtocolCoin';
import { useOpenSet } from '@/components/ui/useOpenSet';
import { TOYS } from '@/components/home/BugToys';
import { creditedAudits, toSlug, type AuditEntry } from '@/data/projects';

const PLATFORM: Record<AuditEntry['platform'], string> = {
  code4rena: 'Code4rena',
  sherlock: 'Sherlock',
  cantina: 'Cantina',
  immunefi: 'Immunefi',
  private: 'Private',
};

function severityLabel({ high, medium }: AuditEntry['findings']) {
  return [high && `${high} High`, medium && `${medium} Medium`]
    .filter(Boolean)
    .join(', ');
}

/** "🥉" and "#18" both read as a placing. */
const placing = (rank?: string) => (rank === '🥉' ? '#3' : rank);

function Row({
  audit: a,
  open,
  onToggle,
}: {
  audit: AuditEntry;
  open: boolean;
  onToggle: () => void;
}) {
  const slug = toSlug(a.protocol);
  const Toy = TOYS[a.protocol];
  return (
    <li className="border-b border-slate-800">
      <h4>
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`bug-${slug}`}
          className="group grid w-full grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-5 text-left transition-colors hover:bg-slate-900/50 sm:grid-cols-[44px_minmax(0,1fr)_100px_90px_auto] sm:gap-x-5 sm:px-3"
        >
          <ProtocolCoin
            src={a.logoUrl}
            name={a.protocol}
            size={40}
            logoBg={a.logoBg}
          />
          <span>
            <span className="block text-base leading-snug font-medium text-slate-100 group-hover:text-white sm:text-lg">
              {a.headline}
            </span>
            <span className="mt-1 block text-sm text-slate-500">
              {a.protocol}
            </span>
          </span>
          <span
            className="col-start-2 row-start-2 text-sm font-medium sm:col-start-auto sm:row-start-auto"
            style={{ color: a.findings.high ? '#fb923c' : '#facc15' }}
          >
            {severityLabel(a.findings)}
            <span className="ml-2 font-normal text-slate-500 sm:hidden">
              {PLATFORM[a.platform]} {placing(a.rank)}
            </span>
          </span>
          <span className="hidden text-right text-sm text-slate-400 sm:block">
            {PLATFORM[a.platform]}
            <span className="block text-slate-500 tabular-nums">
              {placing(a.rank)}
            </span>
          </span>
          <span
            aria-hidden
            className="col-start-3 row-start-1 w-5 text-right font-mono text-lg text-slate-500 group-hover:text-slate-300 sm:col-start-auto sm:row-start-auto"
          >
            {open ? '−' : '+'}
          </span>
        </button>
      </h4>
      <Collapse id={`bug-${slug}`} open={open}>
        <div className="pb-6 sm:pr-3 sm:pl-[76px]">
          <div className="rounded-xl bg-slate-900/70 p-4 sm:p-6">
            {Toy ? (
              <Toy />
            ) : (
              <p className="leading-relaxed text-slate-300">{a.description}</p>
            )}
            <Link
              href={`/audits/${slug}`}
              className="mt-2 inline-block py-2 text-sm text-slate-100 underline decoration-slate-600 underline-offset-4 transition hover:decoration-slate-300"
            >
              Read the serious version
            </Link>
          </div>
        </div>
      </Collapse>
    </li>
  );
}

export default function BugList() {
  const { isOpen, toggle } = useOpenSet(creditedAudits[0].protocol);
  return (
    <MotionConfig reducedMotion="user">
      <ul className="border-t border-slate-800">
        {creditedAudits.map((a) => (
          <Row
            key={a.protocol}
            audit={a}
            open={isOpen(a.protocol)}
            onToggle={() => toggle(a.protocol)}
          />
        ))}
      </ul>
    </MotionConfig>
  );
}
