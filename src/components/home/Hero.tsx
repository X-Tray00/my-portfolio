'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Typewriter from '@/components/Typewriter';
import CyclingTypewriter from '@/components/CyclingTypewriter';
import ProfileCoin from '@/components/ProfileCoin';

export default function Hero() {
  const [firstDone, setFirstDone] = useState(false);
  const [subtitleDone, setSubtitleDone] = useState(false);
  const [coinSize, setCoinSize] = useState(280);

  const line1 = 'Hi, my name is\nTrayan Marinov';
  const line2 = '(also known as X-Tray)';
  const roles = [
    'a Web3 Security Researcher',
    'a Mathematics & Cognitive Psychology Enthusiast',
    'sometimes a Software Developer',
    'interested in Cybersecurity',
    'also rethinking my life choices at 3AM in the morning',
  ];

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (window.innerHeight <= 500 && w > window.innerHeight) setCoinSize(200);
      else if (w >= 2560) setCoinSize(440);
      else if (w >= 1920) setCoinSize(360);
      else setCoinSize(w < 480 ? 200 : w < 768 ? 230 : w < 1280 ? 270 : 320);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return (
    <header className="mobile-landscape:grid mobile-landscape:max-w-6xl mobile-landscape:grid-cols-[minmax(0,1fr)_240px] mobile-landscape:items-center mobile-landscape:pt-20 mobile-landscape:text-left mx-auto flex flex-col-reverse items-center gap-6 px-4 pt-24 text-center sm:gap-10 sm:px-6 sm:pt-32 md:pt-40 lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:px-10 lg:text-left">
      <div className="w-full max-w-3xl">
        <h1 aria-label={line1.replace('\n', ' ')}>
          <Typewriter
            text={line1}
            speed={100}
            start={!firstDone}
            onDone={() => setFirstDone(true)}
            className="mobile-landscape:text-4xl block text-4xl leading-tight font-semibold tracking-tight whitespace-pre-line sm:text-5xl md:text-6xl"
          />
        </h1>
        <div className="mt-3">
          <Typewriter
            text={line2}
            speed={90}
            start={firstDone}
            onDone={() => setSubtitleDone(true)}
            className="block text-lg text-slate-400 sm:text-xl"
          />
        </div>

        <div className="mt-6 min-h-14 sm:min-h-16">
          {subtitleDone && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-base text-slate-300 sm:text-lg md:text-xl"
            >
              I&apos;m{' '}
              <CyclingTypewriter
                phrases={roles}
                className="font-medium"
                typingSpeed={110}
                deletingSpeed={60}
                pauseBetween={1000}
              />
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mobile-landscape:justify-start mt-4 flex flex-wrap justify-center gap-4 lg:justify-start"
        >
          <Link
            href="/my-projects"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-500"
          >
            View My Work
          </Link>
          <button
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="rounded-xl border border-slate-700 px-6 py-3 text-base font-semibold transition hover:border-slate-600"
          >
            Contact Me
          </button>
        </motion.div>
      </div>

      {/* 16px further right than -right-12 to cancel the header's lg:px-10 */}
      <div className="relative w-full" style={{ minHeight: coinSize }}>
        <div className="absolute inset-x-0 top-0 flex justify-center lg:-top-12 lg:-right-16 lg:justify-end">
          <ProfileCoin
            size={coinSize}
            thickness={Math.round(coinSize / 11)}
            slices={64}
            src="/profile.jpg"
          />
        </div>
      </div>
    </header>
  );
}
