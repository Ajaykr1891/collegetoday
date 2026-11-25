/** Simple percentage bar (profile completeness, application progress). */
export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-bold text-navy-700">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-navy-100" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full bg-saffron-500 transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
