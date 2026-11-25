import clsx from "clsx";
import { Check } from "lucide-react";

export interface Step {
  label: string;
  state: "done" | "current" | "upcoming";
}

/** Horizontal progress steps (application tracking, onboarding). Stacks on phones. */
export function Stepper({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-4 sm:grid-flow-col sm:auto-cols-fr">
      {steps.map((s, i) => (
        <li key={s.label} aria-current={s.state === "current" ? "step" : undefined} className="flex items-center gap-3 sm:flex-col sm:text-center">
          <span
            className={clsx(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold",
              s.state === "done" && "bg-success-600 text-white",
              s.state === "current" && "bg-saffron-500 text-navy-950 ring-4 ring-saffron-100",
              s.state === "upcoming" && "bg-navy-100 text-navy-600",
            )}
          >
            {s.state === "done" ? <Check className="h-4 w-4" aria-hidden /> : i + 1}
          </span>
          <span className={clsx("text-sm font-semibold", s.state === "upcoming" ? "text-navy-500" : "text-navy-900")}>
            {s.label}
            <span className="sr-only"> ({s.state === "done" ? "completed" : s.state === "current" ? "current step" : "upcoming"})</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
