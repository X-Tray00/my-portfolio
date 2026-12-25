'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Collapse from '@/components/ui/Collapse';
import { useOpenSet } from '@/components/ui/useOpenSet';
import { selfFindings, type SelfFinding } from '@/data/selfAudit';

const COLOR: Record<SelfFinding['severity'], string> = {
  High: '#fb923c',
  Medium: '#facc15',
  Low: '#60a5fa',
  Info: '#94a3b8',
};

const facts = [
  ['Scope', '1 human'],
  ['Auditor', 'also Trayan'],
  ['Conflict of interest', 'obviously'],
  ['Tests', 'mostly at 3 AM'],
];

function Stamp({ text, still }: { text: string; still: boolean }) {
  return (
    <motion.span
      className="inline-block rounded-md border-2 border-red-400/80 px-3 py-1 font-mono text-sm font-bold tracking-wider text-red-300 uppercase"
      initial={still ? false : { opacity: 0, scale: 2.2, rotate: 4 }}
      animate={{ opacity: 1, scale: 1, rotate: -5 }}
      transition={{ type: 'spring', stiffness: 520, damping: 24, delay: 0.25 }}
    >
      {text}
    </motion.span>
  );
}

function Row({
  finding: f,
  open,
  onToggle,
  still,
}: {
  finding: SelfFinding;
  open: boolean;
  onToggle: () => void;
  still: boolean;
}) {
  const panel = `self-${f.id}`;
  return (
    <li className="border-b border-slate-800">
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panel}
          className="group grid w-full grid-cols-[52px_minmax(0,1fr)_auto] items-baseline gap-x-3 py-4 text-left transition-colors hover:bg-slate-900/50 sm:px-3"
        >
          <span
            className="font-mono text-sm"
            style={{ color: COLOR[f.severity] }}
          >
            {f.id}
          </span>
          <span className="text-lg leading-snug font-medium text-slate-100 group-hover:text-white">
            {f.title}
          </span>
          <span
            aria-hidden
            className="font-mono text-slate-500 group-hover:text-slate-300"
          >
            {open ? '−' : '+'}
          </span>
        </button>
      </h3>
      <Collapse id={panel} open={open}>
        <div className="pt-1 pr-2 pb-7 sm:pr-3 sm:pl-[76px]">
          <p className="mb-4 leading-relaxed text-slate-300">{f.description}</p>
          <dl className="mb-5 grid grid-cols-[72px_minmax(0,1fr)] gap-y-2 text-sm leading-relaxed">
            <dt className="text-slate-500">Impact</dt>
            <dd className="text-slate-400">{f.impact}</dd>
            <dt className="text-slate-500">Fix</dt>
            <dd className="text-slate-400">{f.fix}</dd>
          </dl>
          <Stamp text={f.status} still={still} />
        </div>
      </Collapse>
    </li>
  );
}

/** Jumps to the contact form with the subject already filled in. */
function submitFinding() {
  const subject = document.querySelector<HTMLInputElement>(
    '#contact input[name="subject"]',
  );
  if (subject) subject.value = '[H-03] I found a bug in Trayan';
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export default function SelfAudit() {
  const { isOpen, toggle } = useOpenSet(selfFindings[0].id);
  const still = useReducedMotion() ?? false;

  return (
    <div>
      <dl className="mb-8 flex flex-wrap gap-x-10 gap-y-4">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs text-slate-500">{k}</dt>
            <dd className="mt-1 text-sm font-medium text-slate-200">{v}</dd>
          </div>
        ))}
      </dl>

      <ul className="border-t border-slate-800">
        {selfFindings.map((f) => (
          <Row
            key={f.id}
            finding={f}
            open={isOpen(f.id)}
            onToggle={() => toggle(f.id)}
            still={still}
          />
        ))}
      </ul>

      <p className="mt-6 text-sm leading-relaxed text-slate-400">
        Found one I missed? The contest is still open and the prize pool is my
        gratitude.{' '}
        <button
          onClick={submitFinding}
          className="py-1 text-slate-100 underline decoration-slate-600 underline-offset-4 transition hover:decoration-slate-300"
        >
          Submit a finding
        </button>
      </p>
    </div>
  );
}
