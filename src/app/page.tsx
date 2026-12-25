import { createHash } from 'crypto';
import Hero from '@/components/home/Hero';
import SelectedWork from '@/components/home/SelectedWork';
import About from '@/components/home/About';
import Ledger from '@/components/home/Ledger';
import ServicesSection from '@/components/home/ServicesSection';
import ContactSection from '@/components/home/ContactSection';
import { GENESIS, ledger, preimage, type SealedBlock } from '@/data/ledger';

function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
      <div className="h-px bg-gradient-to-r from-transparent via-slate-700/60 to-transparent" />
    </div>
  );
}

/** Sealed on the server at build time. The browser only ever re-checks it. */
function seal(): SealedBlock[] {
  let prev = GENESIS;
  return ledger.map((entry) => {
    prev = createHash('sha256').update(preimage(prev, entry)).digest('hex');
    return { ...entry, hash: prev };
  });
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Hero />
      <SelectedWork />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Ledger sealed={seal()} />
      <SectionDivider />
      <ServicesSection />
      <SectionDivider />
      <ContactSection />
    </main>
  );
}
