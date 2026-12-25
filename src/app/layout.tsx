import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';
import 'katex/dist/katex.min.css'; // math styling

const inter = Inter({ subsets: ['latin'] });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.trayanmarinov.com'),
  title: 'Trayan Marinov - a security researcher and developer',
  description:
    'Web3 security researcher and software developer. Finds bugs in other people\'s contracts, writes new ones at home.',
  openGraph: { type: 'website', siteName: 'Trayan Marinov', url: '/' },
  twitter: { card: 'summary_large_image', creator: '@XTray00' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable} data-scroll-behavior="smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

