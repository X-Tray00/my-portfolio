'use client';
import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

// Llama tokens for the same 3,097 claims from 150 documents, from the final
// thesis (conclusion and section 6.7). The ratio is 10.51x.
const RUNS = [
  { label: 'CG-HD, first stage', tokens: 212_944, fill: '#818cf8' },
  { label: 'Naive baseline', tokens: 2_238_940, fill: '#475569' },
];
const MAX = Math.max(...RUNS.map((r) => r.tokens));

export default function TokenBars() {
  const ref = useRef<HTMLDListElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const still = useReducedMotion();

  return (
    <figure>
      <dl ref={ref} className="space-y-5">
        {RUNS.map((r, i) => (
          <div key={r.label}>
            <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
              <dt className="text-slate-300">{r.label}</dt>
              <dd className="text-slate-100 tabular-nums">
                {r.tokens.toLocaleString('en-US')}
              </dd>
            </div>
            <motion.div
              className="h-3 origin-left rounded-r-[4px]"
              style={{
                width: `${(r.tokens / MAX) * 100}%`,
                background: r.fill,
              }}
              initial={{ scaleX: still ? 1 : 0 }}
              animate={inView || still ? { scaleX: 1 } : undefined}
              transition={{ duration: 0.4 + i * 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        ))}
      </dl>
      <figcaption className="mt-5 text-xs leading-relaxed text-slate-500">
        Llama tokens for the same 3,097 claims. Bars are to scale. Llamas not
        shown.
      </figcaption>
    </figure>
  );
}
