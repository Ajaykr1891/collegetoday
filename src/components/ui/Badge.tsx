import clsx from "clsx";
import type { Tone } from "@/lib/status";

export const toneClasses: Record<Tone, string> = {
  navy: "bg-navy-900 text-white",
  blue: "bg-navy-500/10 text-navy-600",
  orange: "bg-saffron-100 text-saffron-700",
  green: "bg-success-50 text-success-700",
  red: "bg-danger-50 text-danger-700",
  gray: "bg-navy-50 text-navy-700",
};

/** Small status/label pill. */
export function Badge({ tone = "blue", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={clsx("inline-flex items-center rounded-full px-3 py-1 text-xs font-bold", toneClasses[tone])}>
      {children}
    </span>
  );
}
