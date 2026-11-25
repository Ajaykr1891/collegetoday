import clsx from "clsx";
import type { LucideIcon } from "lucide-react";
import { DemoBadge } from "./Demo";

/** A single dashboard number. Set `demo` for sample figures. */
export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  trend,
  demo = false,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  /** e.g. { text: "+12% vs last month", tone: "up" } */
  trend?: { text: string; tone: "up" | "down" | "flat" };
  demo?: boolean;
}) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-navy-700">{label}</p>
        {Icon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-500">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
        )}
      </div>
      <p className="font-display mt-3 text-3xl text-navy-900">{value}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
        {trend && (
          <span
            className={clsx(
              "font-bold",
              trend.tone === "up" && "text-success-700",
              trend.tone === "down" && "text-danger-700",
              trend.tone === "flat" && "text-navy-600",
            )}
          >
            {trend.text}
          </span>
        )}
        {hint && <span className="text-navy-500">{hint}</span>}
        {demo && <DemoBadge />}
      </div>
    </div>
  );
}
