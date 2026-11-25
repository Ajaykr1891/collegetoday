import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

/** Last item is the current page (no link). */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-navy-600">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.label} className="flex items-center gap-1.5">
              {c.href && !last ? (
                <Link href={c.href} className="inline-block py-2.5 hover:text-navy-900 hover:underline">{c.label}</Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "font-semibold text-navy-900" : undefined}>{c.label}</span>
              )}
              {!last && <ChevronRight className="h-4 w-4 text-navy-300" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
