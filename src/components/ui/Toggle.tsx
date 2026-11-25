"use client";

import clsx from "clsx";

/** On/off switch. Keyboard: Space or Enter toggles. `label` is read by screen readers. */
export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-bold text-navy-900">{label}</p>
        {description && <p className="mt-0.5 text-sm text-navy-600">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={clsx("relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition before:absolute before:-inset-2.5 before:content-['']", checked ? "bg-navy-900" : "bg-navy-200")}
      >
        <span className={clsx("absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform", checked && "translate-x-5")} aria-hidden />
      </button>
    </div>
  );
}
