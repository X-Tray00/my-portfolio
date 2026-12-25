'use client';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionSig from '@/components/ui/SectionSig';
import GradientText from '@/components/ui/GradientText';
import SelfAudit from '@/components/home/SelfAudit';
import { creditedFindings } from '@/data/projects';

const skills = [
  // Languages & runtimes
  'TypeScript',
  'JavaScript',
  'Python',
  'Solidity',
  'Rust',
  'Go',
  'C',
  'C++',
  'C#',
  'Java',
  // Frontend & mobile
  'React',
  'Next.js',
  'React Native',
  'Tailwind CSS',
  // Backend & databases
  'Node.js',
  'Spring Boot',
  'PostgreSQL',
  'Docker',
  // Blockchain
  'EVM',
  'Soroban',
  'Foundry',
  'Hardhat',
  'ethers.js',
  'Web3.js',
  // Security
  'Penetration Testing',
  'OWASP',
  'Slither',
  'Linux',
  'macOS',
  'Active Directory',
];

// Value Protected = combined market cap of protocols where a finding was
// confirmed (CoinGecko, July 2026). It is market cap, not TVL.
const stats = [
  { label: 'Credited Findings', value: String(creditedFindings) },
  { label: 'Best Contest Rank', value: '#3' },
  { label: 'Protocols Reviewed', value: '20+' },
  { label: 'Value Protected', value: '$550M+' },
];

const education = [
  {
    title: 'MSc in Management of Business, Innovation & Technology',
    place: 'CITY College, University of York Europe Campus, Sofia',
    when: 'Ongoing',
  },
  {
    title: "Bachelor's in Informatics",
    place: 'New Bulgarian University, Sofia',
    when: 'Thesis defended on November 27, 2026. No casualties.',
  },
];

function Education() {
  return (
    <ScrollReveal delay={0.15}>
      <div className="border-l border-slate-700/70 pl-6">
        <h3 className="mb-5 text-base font-semibold text-slate-100">
          Education
        </h3>
        <ul className="space-y-6">
          {education.map((e) => (
            <li key={e.title}>
              <p className="text-sm leading-snug font-medium text-slate-200">
                {e.title}
              </p>
              <p className="mt-1 text-sm text-slate-400">{e.place}</p>
              <p className="mt-1 text-xs text-slate-500">{e.when}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-8 mb-2 text-base font-semibold text-slate-100">
          Mentoring
        </h3>
        <p className="text-sm leading-relaxed text-slate-400">
          Since December 2026 I have been teaching a junior researcher Web3
          security. Lesson one was to trust nobody, including me.
        </p>
      </div>
    </ScrollReveal>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 pt-32 pb-24 sm:px-6 lg:px-10"
    >
      <ScrollReveal>
        <SectionSig name="auditMyself" selector="0x4a17e790" />
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="mb-6 max-w-2xl text-3xl leading-snug font-bold text-slate-100 sm:text-4xl">
          I also audited myself.{' '}
          <GradientText
            className="font-bold"
            colors={['#818cf8', '#c084fc', '#38bdf8', '#818cf8']}
          >
            It went badly.
          </GradientText>
        </h2>
      </ScrollReveal>
      <div className="mb-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <ScrollReveal delay={0.1}>
          <p className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
            I&apos;m Trayan. I write software, and I read other people&apos;s
            software looking for the part where the author got tired. Mostly
            smart contracts, because there the mistakes come with a price tag.
            So far everything I open turns out to be held together by duct tape
            and optimism, so it seemed fair to check the person holding the
            tape.
          </p>
          <SelfAudit />
        </ScrollReveal>
        <Education />
      </div>

      <div className="mb-14 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        {stats.map((s, i) => (
          <ScrollReveal key={s.label} delay={i * 0.08}>
            <div>
              <p className="text-2xl font-bold text-slate-100 sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{s.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.1}>
        <p className="mb-4 text-xs font-semibold tracking-widest text-slate-500 uppercase">
          Technologies &amp; Tools
        </p>
      </ScrollReveal>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <ScrollReveal key={skill} delay={i * 0.03} direction="none">
            <span className="cursor-default rounded-full border border-slate-700 bg-slate-900/40 px-3 py-1.5 text-sm text-slate-300 transition hover:border-indigo-500/60 hover:text-indigo-300">
              {skill}
            </span>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
