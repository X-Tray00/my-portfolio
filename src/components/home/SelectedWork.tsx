import Link from 'next/link';
import StatusChip from '@/components/ui/StatusChip';
import BugList from '@/components/home/BugList';
import TokenBars from '@/components/home/TokenBars';
import { projects, type SoftwareProject } from '@/data/projects';

const software = projects.filter(
  (p): p is SoftwareProject => p.type === 'software',
);
const byName = (name: string) => software.find((p) => p.name === name)!;
const lead = byName('CG-HD');
const others = ['ICARUS', 'Flipper EVM Wallet', 'Scampions'].map(byName);

function Findings() {
  return (
    <>
      <BugList />
      <p className="mt-6 text-sm text-slate-400">
        Yes, I kept{' '}
        <Link
          href="/proof"
          className="inline-block py-2 text-slate-100 underline decoration-slate-600 underline-offset-4 transition hover:decoration-slate-300"
        >
          the receipts
        </Link>
        .
      </p>
    </>
  );
}

function Software() {
  return (
    <>
      <article className="grid gap-10 rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 sm:p-9 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <h4 className="text-2xl font-semibold text-slate-100">
              {lead.name}
            </h4>
            <StatusChip status={lead.status} />
          </div>
          <p className="leading-relaxed text-slate-400">{lead.description}</p>
        </div>
        <div className="lg:pt-1">
          <p className="mb-6 text-slate-300">
            <span className="mr-2 text-4xl font-semibold tracking-tight text-slate-100">
              {lead.stat?.value}
            </span>
            {lead.stat?.label}
          </p>
          <TokenBars />
        </div>
      </article>

      <div className="mt-10 grid gap-10 md:grid-cols-3">
        {others.map((p) => (
          <article key={p.name}>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <h4 className="text-lg font-semibold text-slate-100">{p.name}</h4>
              <StatusChip status={p.status} />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {p.description}
            </p>
            {p.githubUrl && (
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block py-1 text-sm text-slate-100 underline decoration-slate-600 underline-offset-4 transition hover:decoration-slate-300"
              >
                View on GitHub
              </a>
            )}
          </article>
        ))}
      </div>
      <p className="mt-10 text-sm text-slate-400">
        <Link
          href="/my-projects"
          className="inline-block py-2 text-slate-100 underline decoration-slate-600 underline-offset-4 transition hover:decoration-slate-300"
        >
          All {software.length} software projects
        </Link>
      </p>
    </>
  );
}

const BANDS = [
  {
    title: 'Other people’s bugs',
    body: 'I read strangers’ code and file complaints. These were accepted. Open one and break it yourself.',
    Content: Findings,
  },
  {
    title: 'My own bugs',
    body: 'Things I built myself. I haven’t found the bugs yet, which worries me professionally.',
    Content: Software,
  },
];

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 lg:px-10"
    >
      <h2 className="sr-only">Selected work</h2>
      {BANDS.map(({ title, body, Content }, i) => (
        <div key={title} className={i === 0 ? '' : 'mt-24'}>
          <h3 className="text-3xl leading-snug font-bold text-slate-100 sm:text-4xl">
            {title}
          </h3>
          <p className="mt-2 mb-10 max-w-xl text-lg text-slate-400">{body}</p>
          <Content />
        </div>
      ))}
    </section>
  );
}
