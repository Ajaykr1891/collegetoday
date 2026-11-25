"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Heart, Plus, X } from "lucide-react";
import { useStudentDemo } from "./StudentDemoProvider";
import { Card } from "@/components/ui/Card";
import { SearchInput } from "@/components/ui/Controls";
import { EmptyState } from "@/components/ui/EmptyState";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { colleges } from "@/data/colleges";
import { getCollegeBySlug } from "@/data/college-queries";

const MAX = 5;

/** A ranked shortlist of up to five colleges. Order is the student's own choice. */
export function PreferredColleges() {
  const { preferred, setPreferred } = useStudentDemo();
  const [q, setQ] = useState("");

  const items = preferred.map((slug) => getCollegeBySlug(slug)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const full = items.length >= MAX;

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query || full) return [];
    return colleges.filter((c) => !preferred.includes(c.slug) && `${c.name} ${c.city} ${c.state}`.toLowerCase().includes(query)).slice(0, 5);
  }, [q, preferred, full]);

  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= preferred.length) return;
    const next = [...preferred];
    [next[i], next[j]] = [next[j], next[i]];
    setPreferred(next);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
      <div className="min-w-0">
        {items.length === 0 ? (
          <EmptyState icon={Heart} title="No preferred colleges yet" description="Search on the right and add up to five colleges in your order of choice." />
        ) : (
          <ol className="space-y-3">
            {items.map((c, i) => (
              <li key={c.slug}>
                <Card className="flex items-center gap-3 !p-4 sm:gap-4">
                  <span className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white" aria-hidden>{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/colleges/${c.slug}`} className="font-display block truncate text-lg text-navy-900 hover:underline">{c.name}</Link>
                    <p className="truncate text-sm text-navy-600">{c.city}, {c.state}{c.sample && " · Sample listing"}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${c.name} up`} className="rounded-full p-3 text-navy-700 hover:bg-navy-50 disabled:opacity-30"><ArrowUp className="h-5 w-5" aria-hidden /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={`Move ${c.name} down`} className="rounded-full p-3 text-navy-700 hover:bg-navy-50 disabled:opacity-30"><ArrowDown className="h-5 w-5" aria-hidden /></button>
                    <button type="button" onClick={() => setPreferred(preferred.filter((s) => s !== c.slug))} aria-label={`Remove ${c.name}`} className="rounded-full p-3 text-navy-700 hover:bg-danger-50 hover:text-danger-700"><X className="h-5 w-5" aria-hidden /></button>
                  </div>
                </Card>
              </li>
            ))}
          </ol>
        )}
        <Alert variant="info" className="mt-6">Your order is only a preference. It does not affect any college&apos;s own admission process. This list resets when you refresh the demo.</Alert>
      </div>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Add a college</h2>
        <p className="mt-1 text-sm text-navy-600">{full ? `You have chosen the maximum of ${MAX}. Remove one to add another.` : `${items.length} of ${MAX} chosen`}</p>
        <label htmlFor="pref-search" className="sr-only">Search colleges to add</label>
        <SearchInput id="pref-search" placeholder="Search by college or city" value={q} onChange={(e) => setQ(e.target.value)} disabled={full} className="mt-4" />
        {results.length > 0 && (
          <ul className="mt-4 divide-y divide-navy-100 rounded-2xl border border-navy-100" aria-label="Search results">
            {results.map((c) => (
              <li key={c.slug} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="min-w-0"><span className="block truncate text-sm font-bold text-navy-900">{c.name}</span><span className="text-xs text-navy-500">{c.city}, {c.state}</span></span>
                <button type="button" aria-label={`Add ${c.name}`} onClick={() => { setPreferred(preferred.length >= MAX ? preferred : [...preferred, c.slug]); setQ(""); }} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-700"><Plus className="h-3.5 w-3.5" aria-hidden /> Add</button>
              </li>
            ))}
          </ul>
        )}
        <Button href="/colleges" variant="ghost" className="mt-5 w-full">Browse all colleges</Button>
      </Card>
    </div>
  );
}
