"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SearchX } from "lucide-react";
import { colleges } from "@/data/colleges";
import { CollegeCard } from "@/components/ui/CollegeCard";
import type { College, CollegeType } from "@/types";

const PAGE_SIZE = 12;
const types: Array<CollegeType | "All"> = ["All", "Private", "Government", "Deemed", "Central", "Other"];

const selectClass =
  "rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-800 focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200";

/**
 * Searchable, filterable college list.
 * `items` lets a page pass a pre-filtered list (a state, a type...); the default is every listing.
 * `showStateFilter` can be turned off on single-state pages.
 */
export function CollegeExplorer({
  items = colleges,
  showStateFilter = true,
}: {
  items?: College[];
  showStateFilter?: boolean;
}) {
  // The homepage search sends ?q=...&state=... ; start from those values.
  const params = useSearchParams();
  const stateOptions = useMemo(() => Array.from(new Set(items.map((c) => c.state))).sort(), [items]);
  const initialState = params.get("state") ?? "";
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [state, setState] = useState(stateOptions.includes(initialState) ? initialState : "All");
  const [type, setType] = useState<CollegeType | "All">("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const availableTypes = useMemo(
    () => types.filter((t) => t === "All" || items.some((c) => c.type === t)),
    [items],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (c) =>
        (state === "All" || c.state === state) &&
        (type === "All" || c.type === type) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.courses.some((x) => x.toLowerCase().includes(q))),
    );
  }, [items, query, state, type]);

  // Reset pagination whenever filters change.
  const update = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setVisible(PAGE_SIZE);
  };

  return (
    <div>
      <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-card sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-500" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => update(setQuery)(e.target.value)}
            placeholder="Search by college, city or course (e.g. MBA)"
            aria-label="Search colleges"
            className="w-full rounded-xl border border-navy-200 py-3 pl-11 pr-4 text-sm focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-200"
          />
        </div>
        {showStateFilter && (
        <select value={state} onChange={(e) => update(setState)(e.target.value)} aria-label="Filter by state" className={selectClass}>
          <option value="All">All states</option>
          {stateOptions.map((s) => <option key={s}>{s}</option>)}
        </select>
        )}
        <select value={type} onChange={(e) => update(setType)(e.target.value as CollegeType | "All")} aria-label="Filter by type" className={selectClass}>
          {availableTypes.map((t) => <option key={t} value={t}>{t === "All" ? "All types" : t}</option>)}
        </select>
      </div>

      <h2 className="sr-only">College results</h2>
      <p className="mt-6 text-sm text-navy-500" aria-live="polite">
        Showing {Math.min(visible, results.length)} of {results.length} colleges
      </p>

      {results.length ? (
        <>
          <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.slice(0, visible).map((c) => <CollegeCard key={c.slug} college={c} />)}
          </div>
          {visible < results.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="rounded-full border border-navy-900/15 px-7 py-3 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white"
              >
                Load more colleges
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-navy-200 py-16 text-center">
          <SearchX className="h-10 w-10 text-navy-300" aria-hidden />
          <p className="mt-3 font-semibold text-navy-800">No colleges match your filters</p>
          <p className="text-sm text-navy-500">Try clearing a filter or searching a different course.</p>
        </div>
      )}
    </div>
  );
}
