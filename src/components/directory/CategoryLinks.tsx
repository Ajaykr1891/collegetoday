import Link from "next/link";
import clsx from "clsx";
import { categories } from "@/data/directory/catalog";
import { collegesInCategory, publicColleges, publicUniversities } from "@/data/directory/queries";

/** Quick links between the directory's sections. `current` is the href of the page being viewed. */
export function CategoryLinks({ current }: { current?: string }) {
  const links = [
    { href: "/private-colleges", label: "All private colleges", count: publicColleges.length },
    { href: "/private-universities", label: "Private universities", count: publicUniversities.length },
    ...categories.map((c) => ({ href: `/private-colleges/course/${c.slug}`, label: c.label, count: collegesInCategory(c.slug).length })),
  ].filter((l, i) => i < 2 || l.count > 0);

  return (
    <nav aria-label="Directory sections" className="mb-8">
      <ul className="flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={current === l.href ? "page" : undefined}
              className={clsx(
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
                current === l.href ? "border-navy-900 bg-navy-900 text-white" : "border-navy-100 bg-white text-navy-800 hover:border-navy-300",
              )}
            >
              {l.label} <span className={clsx("text-xs", current === l.href ? "text-navy-100" : "text-navy-500")}>{l.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
