// Lightweight SVG charts (no chart library). Each has a text summary for screen
// readers. Sample data must be labelled DEMO by the page that uses them.

type Swatch = "navy" | "blue" | "orange" | "soft" | "green" | "red";

const swatches: Record<Swatch, { fill: string; stroke: string; bg: string }> = {
  navy: { fill: "fill-navy-900", stroke: "stroke-navy-900", bg: "bg-navy-900" },
  blue: { fill: "fill-navy-500", stroke: "stroke-navy-500", bg: "bg-navy-500" },
  orange: { fill: "fill-saffron-500", stroke: "stroke-saffron-500", bg: "bg-saffron-500" },
  soft: { fill: "fill-navy-200", stroke: "stroke-navy-200", bg: "bg-navy-200" },
  green: { fill: "fill-success-600", stroke: "stroke-success-600", bg: "bg-success-600" },
  red: { fill: "fill-danger-600", stroke: "stroke-danger-600", bg: "bg-danger-600" },
};

export interface BarDatum {
  label: string;
  value: number;
}

/** Vertical bars. `format` controls the number labels (default: plain number). */
export function BarChart({
  data,
  ariaLabel,
  format = (n) => String(n),
  swatch = "blue",
}: {
  data: BarDatum[];
  ariaLabel: string;
  format?: (n: number) => string;
  swatch?: Swatch;
}) {
  const W = 600;
  const H = 260;
  const pad = { top: 24, bottom: 36, left: 8, right: 8 };
  const max = Math.max(1, ...data.map((d) => d.value));
  const slot = (W - pad.left - pad.right) / data.length;
  const bar = Math.min(48, slot * 0.6);
  const plotH = H - pad.top - pad.bottom;

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="h-auto w-full">
        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line key={g} x1={pad.left} x2={W - pad.right} y1={pad.top + plotH * (1 - g)} y2={pad.top + plotH * (1 - g)} className="stroke-navy-100" strokeWidth="1" />
        ))}
        {data.map((d, i) => {
          const h = (d.value / max) * plotH;
          const x = pad.left + slot * i + (slot - bar) / 2;
          const y = pad.top + plotH - h;
          return (
            <g key={d.label}>
              <rect x={x} y={y} width={bar} height={h} rx="8" className={swatches[swatch].fill} />
              <text x={x + bar / 2} y={y - 6} textAnchor="middle" className="fill-navy-800 text-[12px] font-bold">{format(d.value)}</text>
              <text x={x + bar / 2} y={H - 12} textAnchor="middle" className="fill-navy-600 text-[12px]">{d.label}</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="sr-only">
        {ariaLabel}: {data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}
      </figcaption>
    </figure>
  );
}

export interface DonutSegment {
  label: string;
  value: number;
  swatch: Swatch;
}

/** Ring chart with a centre label and a legend. */
export function DonutChart({
  segments,
  ariaLabel,
  centerValue,
  centerLabel,
}: {
  segments: DonutSegment[];
  ariaLabel: string;
  centerValue?: string;
  centerLabel?: string;
}) {
  const total = Math.max(1, segments.reduce((s, x) => s + x.value, 0));
  const r = 70;
  const C = 2 * Math.PI * r;
  let offset = 0;

  return (
    <figure className="flex flex-col items-center gap-6 sm:flex-row sm:flex-wrap">
      <svg viewBox="0 0 200 200" role="img" aria-label={ariaLabel} className="h-48 w-48 shrink-0 -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" strokeWidth="26" className="stroke-navy-50" />
        {segments.map((s) => {
          const len = (s.value / total) * C;
          const el = (
            <circle
              key={s.label}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              strokeWidth="26"
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-offset}
              className={swatches[s.swatch].stroke}
            />
          );
          offset += len;
          return el;
        })}
        {centerValue && (
          <g className="rotate-90 origin-center">
            <text x="100" y="100" textAnchor="middle" className="fill-navy-900 text-[28px] font-extrabold">{centerValue}</text>
            {centerLabel && <text x="100" y="120" textAnchor="middle" className="fill-navy-600 text-[11px]">{centerLabel}</text>}
          </g>
        )}
      </svg>
      <figcaption>
        <ul className="space-y-2 text-sm">
          {segments.map((s) => (
            <li key={s.label} className="flex items-center gap-2.5">
              <span className={`h-3 w-3 rounded-full ${swatches[s.swatch].bg}`} aria-hidden />
              <span className="text-navy-800">{s.label}</span>
              <span className="font-bold text-navy-900">{s.value}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
