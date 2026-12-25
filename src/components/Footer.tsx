import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-6 px-4">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Trayan Marinov</p>
        <Link href="/proof" className="py-1 text-xs text-slate-500 transition hover:text-slate-300">Receipts</Link>
      </div>
    </footer>
  );
}
