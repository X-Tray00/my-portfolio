'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SectionSig from '@/components/ui/SectionSig';
import {
  GENESIS,
  preimage,
  type LedgerEntry,
  type SealedBlock,
} from '@/data/ledger';

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function rehash(entries: LedgerEntry[]): Promise<string[]> {
  const out: string[] = [];
  let prev = GENESIS;
  for (const e of entries) {
    prev = await sha256(preimage(prev, e));
    out.push(prev);
  }
  return out;
}

const short = (h: string) => `${h.slice(0, 10)}…${h.slice(-6)}`;

const month = (d: string) =>
  new Date(`${d}-01T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** What everyone does on LinkedIn. */
function promote(entries: LedgerEntry[]): LedgerEntry[] {
  return entries.map((e) =>
    e.detail.includes('1 Medium on Sherlock')
      ? { ...e, detail: e.detail.replace('1 Medium', '1 Critical') }
      : e,
  );
}

export default function Ledger({ sealed }: { sealed: SealedBlock[] }) {
  const [entries, setEntries] = useState<LedgerEntry[]>(sealed);
  const [hashes, setHashes] = useState<string[]>(() =>
    sealed.map((b) => b.hash),
  );
  const [forging, setForging] = useState(false);

  useEffect(() => {
    let stale = false;
    rehash(entries).then(
      (h) => {
        if (!stale) setHashes(h);
      },
      () => {
        /* no WebCrypto: keep the sealed hashes */
      },
    );
    return () => {
      stale = true;
    };
  }, [entries]);

  const brokenAt = hashes.findIndex((h, i) => h !== sealed[i].hash);
  const intact = brokenAt === -1;

  function forge() {
    setForging(true);
    setEntries(promote(sealed));
  }
  function restore() {
    setForging(false);
    setEntries(sealed);
  }
  function edit(i: number, detail: string) {
    setEntries((prev) => prev.map((e, k) => (k === i ? { ...e, detail } : e)));
  }

  return (
    <section
      id="ledger"
      className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-20 lg:px-10"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionSig name="ledger" selector="0x56397c35" />
        <h2 className="mb-4 text-3xl leading-snug font-bold text-slate-100 sm:text-4xl">
          My CV, but paranoid
        </h2>
        <p className="mb-6 leading-relaxed text-slate-400">
          Every entry is hashed together with the one before it, and your
          browser has just checked them all. Yes, I made a blockchain for one
          person. No, there is no token.
        </p>

        <p
          className="mb-6 flex items-center gap-2.5 text-sm font-medium"
          role="status"
        >
          <span
            className={`h-2 w-2 rounded-full ${intact ? 'bg-emerald-400' : 'bg-red-400'}`}
          />
          <span className={intact ? 'text-emerald-300' : 'text-red-300'}>
            {intact
              ? `${sealed.length} of ${sealed.length} blocks check out`
              : `Caught at block ${brokenAt}`}
          </span>
        </p>

        <button
          onClick={forging ? restore : forge}
          className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
        >
          {forging ? 'Fine, the truth' : 'Exaggerate a little'}
        </button>

        <p className="mt-6 text-sm leading-relaxed text-slate-500">
          {forging
            ? 'I turned a Medium into a Critical, LinkedIn style. The other lines are editable too, go wild.'
            : 'The hashes only prove that nobody edited the list. Whether I am any good is a question for the audit reports.'}
        </p>
      </div>

      <ol reversed start={sealed.length - 1} className="relative">
        <span
          aria-hidden
          className="absolute top-3 bottom-6 left-[5px] w-px bg-slate-700/70"
        />
        {entries
          .map((e, i) => ({ e, i, bad: !intact && i >= brokenAt }))
          .reverse()
          .map(({ e, i, bad }) => (
            <li key={i} className="relative pb-10 pl-9 last:pb-0">
              <motion.span
                aria-hidden
                className="absolute top-[7px] left-0 h-[11px] w-[11px] rounded-[2px]"
                animate={{
                  backgroundColor: bad ? '#f87171' : '#34d399',
                  rotate: bad ? 45 : 0,
                }}
                transition={{
                  duration: 0.25,
                  delay: bad ? (i - brokenAt) * 0.08 : 0,
                }}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-lg font-semibold text-slate-100">
                  {e.title}
                </h3>
                <time dateTime={e.date} className="text-sm text-slate-500">
                  {month(e.date)}
                </time>
              </div>
              {forging ? (
                <input
                  value={e.detail}
                  onChange={(ev) => edit(i, ev.target.value)}
                  aria-label={`Detail of block ${i}`}
                  className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900/60 px-3 py-1.5 text-base text-slate-200 focus:border-indigo-500 focus:outline-none sm:text-sm"
                />
              ) : (
                <p className="mt-1 text-slate-400">{e.detail}</p>
              )}
              <p className="mt-2 font-mono text-[11px] text-slate-500">
                block {i}
                <span
                  className={`ml-3 transition-colors ${bad ? 'text-red-300' : 'text-slate-400'}`}
                >
                  0x{short(hashes[i])}
                </span>
              </p>
            </li>
          ))}
      </ol>
    </section>
  );
}
