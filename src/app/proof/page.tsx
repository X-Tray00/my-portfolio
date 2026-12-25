import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { toSlug } from '@/data/projects';
import {
  CAPTURED_ON,
  HANDLES,
  ORIGINALS,
  PROFILE_ARCHIVE,
  credits,
} from '@/data/proof';

export const metadata: Metadata = {
  title: 'Receipts for the audit findings | Trayan Marinov',
  description:
    'Every credited finding with a link to the published result and, where there is one, an archived copy.',
};

const link =
  'text-slate-100 underline decoration-slate-600 underline-offset-4 transition hover:decoration-slate-300';

export default function ProofPage() {
  const high = credits.filter((c) => c.severity === 'high').length;

  return (
    <main className="min-h-screen px-4 pt-28 pb-24 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
          Receipts
        </h1>
        <p className="mb-14 max-w-2xl text-lg leading-relaxed text-slate-400">
          Code4rena is winding down and I have trust issues, so I keep copies.{' '}
          {credits.length} credited findings, {high} High and{' '}
          {credits.length - high} Medium. The code next to each one is the
          section of the report with my handle in it. ENS says dup because
          Immunefi credits it as a duplicate, and the proof there is the
          leaderboard.
        </p>

        <ul className="border-t border-slate-800">
          {credits.map((c) => (
            <li
              key={c.protocol + c.reportId}
              className="grid gap-x-8 gap-y-2 border-b border-slate-800 py-6 sm:grid-cols-[72px_minmax(0,1fr)_auto]"
            >
              <span className="font-mono text-sm leading-7 text-slate-100">
                {c.reportId}
              </span>
              <div>
                <p className="text-lg leading-snug font-medium text-slate-100">
                  {c.title}
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  <Link
                    href={`/audits/${toSlug(c.protocol)}`}
                    className="transition hover:text-slate-200"
                  >
                    {c.protocol}
                  </Link>
                  <span className="text-slate-500">
                    {' '}
                    · {c.severity === 'high' ? 'High' : 'Medium'} · {c.rank}{' '}
                    place
                    {c.submission &&
                      c.submission !== c.reportId &&
                      ` · submission ${c.submission}`}
                  </span>
                </p>
              </div>
              <p className="-my-1 flex items-start gap-6 text-sm sm:justify-end">
                <a
                  href={c.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${link} py-2`}
                >
                  {c.linkLabel ?? 'Report'}
                </a>
                {c.archiveUrl && (
                  <a
                    href={c.archiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link} py-2`}
                  >
                    Archived copy
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400">
          Other auditors reported these bugs too. Great minds, same prize pool.
          My handles are{' '}
          <a
            href={HANDLES.code4rena.url}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            {HANDLES.code4rena.name}
          </a>{' '}
          on Code4rena (
          <a
            href={PROFILE_ARCHIVE}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            archived profile
          </a>
          ),{' '}
          <a
            href={HANDLES.sherlock.url}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            {HANDLES.sherlock.name}
          </a>{' '}
          on Sherlock and{' '}
          <a
            href={HANDLES.immunefi.url}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            {HANDLES.immunefi.name}
          </a>{' '}
          on Immunefi.
        </p>

        <section className="mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <figure>
            <Image
              src="/proof/code4rena-highlights-2026-12-25.webp"
              alt="Code4rena profile of X-Tray03: 3rd place in THORWallet with 1 High, 18th in Forte Float128 with 2 High, 66th in Virtuals Protocol with 1 Medium, 68th in K2 with 1 High."
              width={660}
              height={390}
              className="w-full rounded-xl border border-slate-800"
            />
            <figcaption className="mt-3 text-sm text-slate-500">
              My Code4rena profile on {CAPTURED_ON}, cropped. Yes, this is how I
              spent Christmas.
            </figcaption>
          </figure>
          <div>
            <h2 className="mb-3 text-lg font-semibold text-slate-100">
              Originals
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-slate-400">
              I have the uncropped screenshots and will send them if you ask.
              The SHA-256 hashes are here so you know I didn&apos;t open
              Photoshop in between.
            </p>
            <dl className="space-y-4">
              {ORIGINALS.map((o) => (
                <div key={o.sha256}>
                  <dt className="text-sm text-slate-300">{o.file}</dt>
                  <dd className="mt-1 font-mono text-[11px] leading-relaxed break-all text-slate-500">
                    {o.sha256}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </main>
  );
}
