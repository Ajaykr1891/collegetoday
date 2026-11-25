import clsx from "clsx";

export const inputClass = (error?: string) =>
  clsx(
    "w-full rounded-xl border bg-navy-50 px-4 py-3.5 text-sm font-medium text-navy-900 placeholder:font-normal placeholder:text-navy-500 transition focus:bg-white focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60",
    error
      ? "border-danger-600 focus:ring-danger-600/15"
      : "border-transparent hover:border-navy-200 focus:border-navy-500 focus:ring-navy-500/15",
  );

/**
 * Label + control + error message wrapper for forms.
 * The error text gets the id `${id}-error`; the controls in Controls.tsx link to it
 * automatically with aria-describedby.
 */
export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-700">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-navy-500">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-danger-600">
          {error}
        </p>
      )}
    </div>
  );
}
