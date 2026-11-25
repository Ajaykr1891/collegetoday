import clsx from "clsx";

export interface TimelineItem {
  title: string;
  description?: string;
  /** Already formatted, e.g. "05 Mar, 03:30 pm" */
  time: string;
  tone?: "navy" | "orange" | "green" | "gray";
}

const dot = { navy: "bg-navy-900", orange: "bg-saffron-500", green: "bg-success-600", gray: "bg-navy-300" } as const;

/** Vertical activity feed (student activity, lead history, audit trail). */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-navy-100 pl-6">
      {items.map((item, i) => (
        <li key={`${item.title}-${i}`} className="relative">
          <span className={clsx("absolute -left-[1.9rem] top-1 h-3 w-3 rounded-full ring-4 ring-white", dot[item.tone ?? "navy"])} aria-hidden />
          <p className="text-sm font-bold text-navy-900">{item.title}</p>
          {item.description && <p className="mt-0.5 text-sm text-navy-700/80">{item.description}</p>}
          <p className="mt-1 text-xs text-navy-500">{item.time}</p>
        </li>
      ))}
    </ol>
  );
}
