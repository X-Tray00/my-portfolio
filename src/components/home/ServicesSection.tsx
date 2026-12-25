'use client';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionSig from '@/components/ui/SectionSig';
import TiltedCard from '@/components/ui/TiltedCard';
import { services } from '@/data/services';

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-6 lg:px-10"
    >
      <ScrollReveal>
        <SectionSig name="quote" selector="0x999b93af" />
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="mb-3 text-3xl leading-snug font-bold text-slate-100 sm:text-4xl">
          Things you can pay me for
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="mb-12 max-w-xl text-lg text-slate-400">
          I also do some of them for free at 3 AM, but then I pick the project.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {services.map((service, i) => (
          <ScrollReveal key={service.id} delay={i * 0.08} direction="up">
            <TiltedCard className="h-full" rotateAmplitude={5}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-700/60 bg-slate-900/70 p-7 backdrop-blur-sm">
                <div className="mb-4 text-4xl">{service.icon}</div>
                <h3 className="mb-3 text-xl font-bold text-slate-100">
                  {service.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
                <ul className="mb-6 flex-1 space-y-2">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <span className="mt-0.5 shrink-0 text-indigo-400">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    document
                      .getElementById('contact')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-500/60 bg-indigo-600/20 px-5 py-2.5 text-sm font-semibold text-indigo-300 transition hover:border-indigo-400 hover:bg-indigo-600/40 hover:text-indigo-200"
                >
                  {service.cta} →
                </button>
              </div>
            </TiltedCard>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
