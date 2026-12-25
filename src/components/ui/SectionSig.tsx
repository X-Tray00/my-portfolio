/** Section label written as the function the nav calls to get here. */
export default function SectionSig({
  name,
  selector,
}: {
  name: string;
  selector: string;
}) {
  return (
    <p className="mb-4 font-mono text-[13px] text-slate-400" aria-hidden>
      {name}
      <span className="text-slate-600">()</span>
      <span className="ml-3 text-[11px] text-slate-600">{selector}</span>
    </p>
  );
}
