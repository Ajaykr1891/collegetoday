import clsx from "clsx";
import { Search } from "lucide-react";
import { inputClass } from "./Field";

// Form controls that share one look. Give each an `id` and pass `error` to get
// red styling plus aria-invalid / aria-describedby (pair with <Field id=...>).

type WithError = { error?: string };
const aria = (id: string | undefined, error?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error && id ? `${id}-error` : undefined,
});

export function TextInput({ error, className, ...props }: React.InputHTMLAttributes<HTMLInputElement> & WithError) {
  return <input className={clsx(inputClass(error), className)} {...aria(props.id, error)} {...props} />;
}

export function SelectInput({ error, className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & WithError) {
  return (
    <select className={clsx(inputClass(error), className)} {...aria(props.id, error)} {...props}>
      {children}
    </select>
  );
}

export function TextArea({ error, className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & WithError) {
  return <textarea rows={4} className={clsx(inputClass(error), className)} {...aria(props.id, error)} {...props} />;
}

/** Search box with a magnifier icon. Always pass an accessible `aria-label`. */
export function SearchInput({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={clsx("relative", className)}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-500" aria-hidden />
      <input type="search" className={clsx(inputClass(), "pl-11")} {...props} />
    </div>
  );
}

export function Checkbox({
  label,
  error,
  className,
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & WithError & { label: React.ReactNode }) {
  return (
    <div className={className}>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-navy-800">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded-md border-navy-300 accent-navy-900"
          {...aria(props.id, error)}
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={props.id ? `${props.id}-error` : undefined} className="mt-1.5 text-xs font-medium text-danger-600">
          {error}
        </p>
      )}
    </div>
  );
}
