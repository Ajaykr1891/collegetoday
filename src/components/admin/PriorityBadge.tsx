import clsx from "clsx";

const styles = {
  High: "bg-danger-50 text-danger-700",
  Medium: "bg-saffron-100 text-saffron-700",
  Low: "bg-navy-50 text-navy-700",
} as const;

/** Priority shown as a dot AND a word, so it never depends on colour alone. */
export function PriorityBadge({ priority }: { priority: keyof typeof styles }) {
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold", styles[priority])}>
      <span className="h-2 w-2 rounded-full bg-current" aria-hidden />
      {priority}
    </span>
  );
}
