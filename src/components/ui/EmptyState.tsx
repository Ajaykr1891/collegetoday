import { Inbox, type LucideIcon } from "lucide-react";

/** Friendly "nothing here" message with an optional next action. */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-navy-200 bg-white px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-50 text-navy-500">
        <Icon className="h-7 w-7" aria-hidden />
      </span>
      <h2 className="font-display mt-5 text-xl text-navy-900">{title}</h2>
      {description && <p className="mt-2 max-w-sm text-sm leading-relaxed text-navy-700/80">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
