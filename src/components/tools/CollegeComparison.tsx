"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, X } from "lucide-react";
import { SearchInput } from "@/components/ui/Controls";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { EmptyState } from "@/components/ui/EmptyState";
import { colleges } from "@/data/colleges";
import type { College } from "@/types";

const MAX = 3;

const rows: Array<{ label: string; value: (c: College) => React.ReactNode }> = [
  { label: "Type", value: (c) => c.type },
  { label: "City", value: (c) => c.city },
  { label: "State", value: (c) => c.state },
  { label: "Courses listed", value: (c) => (c.courses.length ? c.courses.join(", ") : "Not available yet") },
  { label: "Fees", value: () => "Ask a counsellor" },
  { label: "Source", value: (c) => c.source ?? "Not recorded" },
  { label: "Verification", value: () => <Badge tone="gray">Unverified</Badge> },
  {
    label: "Official site",
    value: (c) =>
      c.website ? (
        <a href={c.website} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-navy-500 underline">Visit</a>
      ) : (
        "Not recorded"
      ),
  },
];

/** Pick up to three colleges and compare the facts we hold. No ranking, no scores. */
export function CollegeComparison() {
  const [selected, setSelected] = useState<College[]>([]);
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query || selected.length >= MAX) return [];
    return colleges
      .filter((c) => !selected.some((s) => s.slug === c.slug))
      .filter((c) => `${c.name} ${c.city} ${c.state}`.toLowerCase().includes(query))
      .slice(0, 6);
  }, [q, selected]);

  const full = selected.length >= MAX;

  return (
    <div>
      <div className="rounded-3xl bg-white p-6 shadow-card">
        <label htmlFor="compare-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-navy-700">
          Add colleges to compare (up to {MAX})
        </label>
        <SearchInput id="compare-search" placeholder="Search by college or city" value={q} onChange={(e) => setQ(e.target.value)} disabled={full} />
        {full && <p className="mt-2 text-sm text-navy-600">You have chosen {MAX} colleges. Remove one to add another.</p>}
        {results.length > 0 && (
          <ul className="mt-4 divide-y divide-navy-100 rounded-2xl border border-navy-100" aria-label="Search results">
            {results.map((c) => (
              <li key={c.slug} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-navy-900">{c.name}</span>
                  <span className="text-xs text-navy-500">{c.city}, {c.state}</span>
                </span>
                <button
                  type="button"
                  onClick={() => { setSelected((s) => (s.length >= MAX ? s : [...s, c])); setQ(""); }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-navy-700"
                  aria-label={`Add ${c.name} to comparison`}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden /> Add
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-8">
        {selected.length === 0 ? (
          <EmptyState title="No colleges selected" description="Search above and add two or three colleges to see them side by side." />
        ) : (
          <>
            <div className="overflow-x-auto rounded-3xl bg-white shadow-card">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <caption className="sr-only">College comparison</caption>
                <thead>
                  <tr className="border-b border-navy-100 bg-navy-50">
                    <th scope="col" className="w-36 px-5 py-4 text-xs font-bold uppercase tracking-wider text-navy-600">Compare</th>
                    {selected.map((c) => (
                      <th key={c.slug} scope="col" className="px-5 py-4 align-top">
                        <Link href={`/colleges/${c.slug}`} className="font-display text-base text-navy-900 hover:underline">{c.name}</Link>
                        <button
                          type="button"
                          onClick={() => setSelected((s) => s.filter((x) => x.slug !== c.slug))}
                          className="mt-2 flex items-center gap-1 text-xs font-semibold text-navy-500 hover:text-danger-700"
                          aria-label={`Remove ${c.name} from comparison`}
                        >
                          <X className="h-3.5 w-3.5" aria-hidden /> Remove
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row" className="px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-navy-500">{r.label}</th>
                      {selected.map((c) => <td key={c.slug} className="px-5 py-3.5 text-navy-900">{r.value(c)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Alert variant="info" className="mt-6">
              This table shows only what is in our listings. It does not rank colleges. Fees, courses, seats and approvals must be confirmed with each institution.
            </Alert>
          </>
        )}
      </div>
    </div>
  );
}
