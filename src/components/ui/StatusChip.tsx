import type { SoftwareStatus } from '@/data/projects';

const STATUS: Record<SoftwareStatus, { label: string; dot: string }> = {
  shipped: { label: 'Completed', dot: '#34d399' },
  active: { label: 'In development', dot: '#818cf8' },
  experimental: { label: 'Experimental', dot: '#fbbf24' },
  university: { label: 'University', dot: '#94a3b8' },
  concept: { label: 'Concept', dot: '#94a3b8' },
};

export default function StatusChip({ status }: { status: SoftwareStatus }) {
  const { label, dot } = STATUS[status];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-2.5 py-0.5 text-xs whitespace-nowrap text-slate-300">
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />
      {label}
    </span>
  );
}
