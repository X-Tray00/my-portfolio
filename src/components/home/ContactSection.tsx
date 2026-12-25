'use client';
import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionSig from '@/components/ui/SectionSig';

const EMAIL = 'adv.t.marinov@gmail.com';
const TWITTER = 'https://x.com/XTray00';

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status !== 'sent') return;
    const end = Date.now() + 1500;
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 1 },
        colors: ['#6366f1', '#818cf8', '#a5b4fc', '#f59e0b', '#34d399'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 1 },
        colors: ['#6366f1', '#818cf8', '#a5b4fc', '#f59e0b', '#34d399'],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  function copyEmail() {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px]">
      {/* Form */}
      <ScrollReveal direction="left">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-slate-400"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Satoshi Nakamoto"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder-slate-600 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-slate-400"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="satoshi@bitcoin.org"
                className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder-slate-600 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-sm font-medium text-slate-400"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Smart contract audit request"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder-slate-600 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-sm font-medium text-slate-400"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="What are you building, when do you need it, and who wrote the scary part?"
              className="w-full resize-none rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-base text-slate-100 placeholder-slate-600 transition focus:border-indigo-500 focus:outline-none sm:text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending' || status === 'sent'}
            className="rounded-xl bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'sending'
              ? 'Sending…'
              : status === 'sent'
                ? '✓ Sent!'
                : 'Send Message'}
          </button>
          {status === 'error' && (
            <p className="text-sm text-red-400">
              My own form just broke. Enjoy the moment, then email me directly.
            </p>
          )}
        </form>
      </ScrollReveal>

      {/* Sidebar */}
      <ScrollReveal direction="right" delay={0.1}>
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5">
            <p className="mb-2 text-xs font-semibold tracking-widest text-slate-500 uppercase">
              Email
            </p>
            <button
              onClick={copyEmail}
              className="group -my-2 flex items-center gap-2 py-3 text-slate-200 transition hover:text-indigo-300"
            >
              <span className="text-sm font-medium">{EMAIL}</span>
              <span className="text-xs text-slate-500 transition group-hover:text-indigo-400">
                {copied ? '✓ Copied' : 'Copy'}
              </span>
            </button>
          </div>

          <a
            href={TWITTER}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 transition hover:border-slate-500 hover:bg-slate-800/60"
          >
            <svg
              className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-slate-200"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.26 5.632 5.905-5.632zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <div>
              <p className="mb-0.5 text-xs font-semibold tracking-widest text-slate-500 uppercase">
                Twitter / X
              </p>
              <p className="text-sm text-slate-300 transition group-hover:text-slate-100">
                @XTray00
              </p>
            </div>
          </a>

          <a
            href="https://github.com/X-Tray00"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 transition hover:border-slate-500 hover:bg-slate-800/60"
          >
            <svg
              className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-slate-200"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <div>
              <p className="mb-0.5 text-xs font-semibold tracking-widest text-slate-500 uppercase">
                GitHub
              </p>
              <p className="text-sm text-slate-300 transition group-hover:text-slate-100">
                X-Tray00
              </p>
            </div>
          </a>

          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <p className="text-xs font-semibold text-emerald-400">
                Available for work
              </p>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Taking on new audits and consulting engagements. Response time:
              &lt;24h.
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pt-24 pb-32 sm:px-6 lg:px-10"
    >
      <ScrollReveal>
        <SectionSig name="disclose" selector="0xeaa41a3b" />
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <h2 className="mb-3 text-3xl leading-snug font-bold text-slate-100 sm:text-4xl">
          Report a vulnerability, or just say hi
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <p className="mb-12 max-w-xl text-lg text-slate-400">
          Audits, consulting, collaborations, or a bug you found on this page. I
          reply within 24 hours.
        </p>
      </ScrollReveal>

      <ContactForm />
    </section>
  );
}
