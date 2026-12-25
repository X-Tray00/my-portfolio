'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

// Nav entries double as Solidity function signatures. The selectors are the real
// first 4 bytes of keccak256(signature), verifiable with `cast sig "owner()"`.
const NAV = [
  { label: 'Home',        sig: 'home',         href: '/',            selector: '0x9fa92f9d' },
  { label: 'My Projects', sig: 'getWork',      href: '/my-projects', selector: '0x1c26d5cb' },
  { label: 'Services',    sig: 'quote',        href: '/#services',   selector: '0x999b93af' },
  { label: 'Contact',     sig: 'disclose',     href: '/#contact',    selector: '0xeaa41a3b' },
];

const HEX = '0123456789abcdef';

/** Rolls the hex digits and locks them left-to-right, ending on the real value. */
function Selector({ value, live }: { value: string; live: boolean }) {
  const body = value.slice(2); // strip '0x', it never scrambles
  const [rolled, setRolled] = useState(body);

  useEffect(() => {
    if (!live) return;
    let locked = 0;

    const roll = window.setInterval(() => {
      setRolled(
        body.slice(0, locked) +
          Array.from({ length: body.length - locked }, () => HEX[(Math.random() * 16) | 0]).join(''),
      );
    }, 28);

    const lock = window.setInterval(() => {
      locked += 1;
      if (locked >= body.length) {
        window.clearInterval(lock);
        window.clearInterval(roll);
        setRolled(body);
      }
    }, 45);

    return () => {
      window.clearInterval(roll);
      window.clearInterval(lock);
    };
  }, [live, body]);

  // Only render the rolling value while live, idle state is always the truth
  return <>0x{live ? rolled : body}</>;
}

/** Which nav entry the page on screen belongs to. */
function routeOf(pathname: string): string {
  if (pathname === '/services') return '/#services';
  if (/^\/(my-projects|audits|proof)/.test(pathname)) return '/my-projects';
  return '/';
}

/** On the home page the active entry follows the section in the middle of the screen. */
function useActive(): string {
  const pathname = usePathname();
  const [section, setSection] = useState('/');

  useEffect(() => {
    if (pathname !== '/') return;
    // The nav targets are the last sections of the page, so the deepest one that
    // has passed the middle of the screen wins, and above them it is always home.
    const update = () => {
      const middle = window.innerHeight * 0.5;
      let current = '/';
      for (const { href } of NAV) {
        const el = href.startsWith('/#') && document.getElementById(href.slice(2));
        if (el && el.getBoundingClientRect().top <= middle) current = href;
      }
      setSection(current);
    };
    const first = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  return pathname === '/' ? section : routeOf(pathname);
}

export default function Navbar() {
  const active = useActive();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/50 bg-slate-950/60 px-4 py-3 backdrop-blur-md sm:px-8 mobile-landscape:py-1.5"
    >
      <div className="mx-auto flex min-h-9 max-w-md items-center justify-between sm:max-w-none sm:justify-center sm:gap-14 lg:gap-20">
        {NAV.map((item) => {
          const isActive = active === item.href;
          // Exactly one item is "hot": the hovered one, or the active one when idle
          const isHot = hovered === item.href || (hovered === null && isActive);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? 'true' : undefined}
              title={item.label}
              // Mouse only: a tap would leave the hover state stuck on phones
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(item.href)}
              onPointerLeave={() => setHovered(null)}
              // The padding grows the tap target to the full bar without moving the text
              className="-my-3 py-3 font-mono leading-none no-underline"
            >
              <span className="relative flex flex-col items-center gap-1 pb-1.5">
                <span
                  className="text-[0.8125rem] transition-colors duration-150"
                  style={{ color: isHot ? '#00ff41' : '#94a3b8' }}
                >
                  {item.sig}
                  <span style={{ color: isHot ? 'rgba(0,255,65,0.55)' : '#475569' }}>()</span>
                </span>

                <span
                  className="text-[0.5625rem] tracking-wider transition-colors duration-150"
                  style={{ color: isHot ? '#00cc33' : '#334155' }}
                >
                  <Selector value={item.selector} live={hovered === item.href || isActive} />
                </span>

                {isHot && (
                  <motion.span
                    layoutId="nav-selector-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 1,
                      background: '#00ff41',
                      boxShadow: '0 0 6px rgba(0,255,65,0.6)',
                    }}
                  />
                )}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
