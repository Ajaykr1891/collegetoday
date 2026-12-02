"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SearchInput } from "@/components/ui/Controls";
import { EmptyState } from "@/components/ui/EmptyState";

export interface PlaceLink {
  name: string;
  href: string;
  count: number;
  note?: string;
}

/** Filterable grid of states, cities or courses with listing counts. Links are prepared by the page. */
export function DirectoryPlaceGrid({ places, noun }: { places: PlaceLink[]; noun: string }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => places.filter((p) => `${p.name} ${p.note ?? ""}`.toLowerCase().includes(q.trim().toLowerCase())), [places, q]);

  return (
    <div>
      <SearchInput aria-label={`Search ${noun}`} placeholder={`Search ${noun}`} value={q} onChange={(e) => setQ(e.target.value)} className="mb-6 max-w-md" />
      {shown.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg text-navy-900">{p.name}</span>
                  <span className="text-xs text-navy-500">{p.count} listing{p.count === 1 ? "" : "s"}{p.note ? ` · ${p.note}` : ""}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-navy-300 transition group-hover:text-saffron-700" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={`No ${noun} found`} description="Try a different spelling." />
      )}
    </div>
  );
}
