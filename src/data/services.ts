export const services = [
  {
    id: 'audit',
    icon: '🔍',
    title: 'Smart Contract Audits',
    description:
      'I read your Solidity or Rust line by line and write down everything that scares me. You get the list before mainnet gets the contract.',
    includes: [
      'Manual line-by-line code review',
      'Automated tooling (Slither, Foundry fuzzing)',
      'Detailed written report with severity ratings',
      'Remediation support & re-check',
    ],
    cta: 'Request an Audit',
  },
  {
    id: 'security-consulting',
    icon: '🛡️',
    title: 'Security Consulting',
    description:
      'For any team building something with a login page, Web3 or not. I ask annoying questions about your architecture now, while the answers are still cheap.',
    includes: [
      'Architecture & threat modelling',
      'Web application security review (OWASP Top 10)',
      'API & authentication security',
      'Ongoing retainer available',
    ],
    cta: 'Get in Touch',
  },
  {
    id: 'it-consulting',
    icon: '💡',
    title: 'IT & Software Consulting',
    description:
      'You have a tech stack, a deadline and a feeling that something is off. I help you find out which of the three is the problem.',
    includes: [
      'Tech stack selection & architecture planning',
      'Code review & refactoring',
      'Database design & optimisation',
      'Team process & tooling improvement',
    ],
    cta: "Let's Talk",
  },
  {
    id: 'software',
    icon: '⚙️',
    title: 'Software Development',
    description:
      'I build web apps, mobile apps, blockchain integrations and automation. Then I attack them myself, because somebody will.',
    includes: [
      'Web applications (Next.js, React, TypeScript)',
      'Mobile apps (React Native)',
      'Smart contract development (Solidity)',
      'APIs, automation & custom tooling',
    ],
    cta: 'Discuss a Project',
  },
] as const;

export type Service = (typeof services)[number];
