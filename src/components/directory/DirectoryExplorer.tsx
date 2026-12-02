"use client";

import { useMemo, useState } from "react";
import { ListFilter, SearchX, X } from "lucide-react";
import { DirectoryCard } from "./DirectoryCard";
import { Field } from "@/components/ui/Field";
import { SearchInput, SelectInput } from "@/components/ui/Controls";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import {
  admissionStatusLabels, degreeLevels, feeBands, genderOptions, hostelOptions, institutionKinds,
  ownerships, recognitionFilterOptions, streams,
} from "@/data/directory/catalog";
import { emptyFilters, filterColleges, sortColleges, uniqueSorted, universityOf } from "@/data/directory/queries";
import type { DirectoryCollege, DirectoryFilters, DirectorySort } from "@/types/directory";

const PAGE_SIZE = 12;

const sortOptions: Array<{ value: DirectorySort; label: string }> = [
  { value: "name", label: "College name (A to Z)" },
  { value: "city", label: "City" },
  { value: "course", label: "Course" },
  { value: "fees", label: "Fees (low to high)" },
  { value: "updated", label: "Recently updated" },
];

type FilterKey = Exclude<keyof DirectoryFilters, "q">;

const labels: Record<FilterKey, string> = {
  state: "State", city: "City", district: "District", kind: "College type", ownership: "Ownership",
  university: "University", course: "Course", level: "Degree level", stream: "Stream", fee: "Fee range",
  hostel: "Hostel", gender: "Gender", recognition: "Recognition status", exam: "Entrance exam", admission: "Admission status",
};

/**
 * Search, filter and sort for the private college directory.
 * `lock` hides filters that the page already fixes (for example State on a state page).
 * Results are never ordered by payment: sorting is only by name, city, course, fees or update date.
 */
export function DirectoryExplorer({
  items,
  lock = [],
  initial,
}: {
  items: DirectoryCollege[];
  lock?: FilterKey[];
  initial?: Partial<DirectoryFilters>;
}) {
  const [f, setF] = useState<DirectoryFilters>({ ...emptyFilters, ...initial });
  const [sort, setSort] = useState<DirectorySort>("name");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [open, setOpen] = useState(false);

  const set = (key: keyof DirectoryFilters, value: string) => {
    setF((prev) => {
      const next = { ...prev, [key]: value };
      // Changing a place clears the narrower places below it, so the filters never contradict each other.
      if (key === "state") { next.city = ""; next.district = ""; }
      if (key === "city") next.district = "";
      return next;
    });
    setVisible(PAGE_SIZE);
  };

  const options = useMemo(() => {
    const inState = items.filter((c) => !f.state || c.state === f.state);
    const inCity = inState.filter((c) => !f.city || c.city === f.city);
    return {
      state: uniqueSorted(items.map((c) => c.state)),
      city: uniqueSorted(inState.map((c) => c.city)),
      district: uniqueSorted(inCity.map((c) => c.district)),
      kind: institutionKinds.filter((k) => items.some((c) => c.kind === k)),
      ownership: ownerships.filter((o) => items.some((c) => c.ownership === o)),
      university: uniqueSorted(items.map(universityOf)),
      course: uniqueSorted(items.flatMap((c) => c.courses.map((x) => x.name))),
      level: degreeLevels.filter((l) => items.some((c) => c.courses.some((x) => x.level === l))),
      stream: streams.filter((s) => items.some((c) => c.courses.some((x) => x.stream === s))),
      exam: uniqueSorted(items.flatMap((c) => c.courses.map((x) => x.entranceExam))),
    };
  }, [items, f.state, f.city]);

  const results = useMemo(() => sortColleges(filterColleges(items, f), sort), [items, f, sort]);

  const active = (Object.keys(labels) as FilterKey[]).filter((k) => f[k] && !lock.includes(k));
  const valueLabel = (k: FilterKey) => {
    if (k === "fee") return feeBands.find((b) => b.value === f.fee)?.label ?? f.fee;
    if (k === "recognition") return recognitionFilterOptions.find((o) => o.value === f.recognition)?.label ?? f.recognition;
    if (k === "admission") return admissionStatusLabels[f.admission as keyof typeof admissionStatusLabels] ?? f.admission;
    return f[k];
  };

  const select = (k: FilterKey, opts: Array<string | { value: string; label: string }>, anyLabel: string) =>
    lock.includes(k) ? null : (
      <Field id={`dx-${k}`} label={labels[k]}>
        <SelectInput id={`dx-${k}`} value={f[k]} onChange={(e) => set(k, e.target.value)}>
          <option value="">{anyLabel}</option>
          {opts.map((o) => typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
        </SelectInput>
      </Field>
    );

  const clearAll = () => { setF({ ...emptyFilters, ...Object.fromEntries(lock.map((k) => [k, f[k]])) }); setVisible(PAGE_SIZE); };

  const panel = (
    <div className="space-y-4">
      {select("state", options.state, "All states")}
      {select("city", options.city, "All cities")}
      {select("district", options.district, "All districts")}
      {select("kind", options.kind, "All types")}
      {select("ownership", options.ownership, "Any ownership")}
      {select("university", options.university, "Any university")}
      {select("course", options.course, "Any course")}
      {select("level", options.level, "Any level")}
      {select("stream", options.stream, "Any stream")}
      {select("fee", feeBands, "Any fee")}
      {select("hostel", hostelOptions, "Any")}
      {select("gender", genderOptions, "Any")}
      {select("recognition", recognitionFilterOptions, "Any")}
      {select("exam", options.exam, "Any exam")}
      {select("admission", Object.entries(admissionStatusLabels).map(([value, label]) => ({ value, label })), "Any")}
    </div>
  );

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[18rem_1fr]">
      <div className="lg:sticky lg:top-24">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="dx-filters"
          className="flex min-h-11 w-full items-center justify-between rounded-2xl bg-white px-5 py-3 text-sm font-bold text-navy-900 shadow-card lg:hidden"
        >
          <span className="inline-flex items-center gap-2"><ListFilter className="h-4 w-4" aria-hidden /> Filters{active.length ? ` (${active.length})` : ""}</span>
          <span aria-hidden>{open ? "Hide" : "Show"}</span>
        </button>
        <div id="dx-filters" className={`${open ? "block" : "hidden"} mt-3 rounded-3xl bg-white p-5 shadow-card lg:mt-0 lg:block lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto`}>
          <h2 className="mb-4 hidden font-display text-lg text-navy-900 lg:block">Filters</h2>
          {panel}
          {active.length > 0 && <div className="mt-5"><Button variant="ghost" onClick={clearAll} className="w-full">Clear all filters</Button></div>}
        </div>
      </div>

      <div className="min-w-0">
        <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-card sm:grid-cols-[1fr_16rem]">
          <SearchInput aria-label="Search the directory" placeholder="Search by college, city or course" value={f.q} onChange={(e) => set("q", e.target.value)} />
          <SelectInput aria-label="Sort colleges" value={sort} onChange={(e) => { setSort(e.target.value as DirectorySort); setVisible(PAGE_SIZE); }}>
            {sortOptions.map((o) => <option key={o.value} value={o.value}>Sort: {o.label}</option>)}
          </SelectInput>
        </div>

        {active.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Active filters">
            {active.map((k) => (
              <li key={k}>
                <button type="button" onClick={() => set(k, "")} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-navy-700" aria-label={`Remove filter ${labels[k]}: ${valueLabel(k)}`}>
                  {labels[k]}: {valueLabel(k)} <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-5 text-sm text-navy-600" aria-live="polite">
          Showing {Math.min(visible, results.length)} of {results.length} colleges. Order follows your sort only, never payment.
        </p>

        {results.length ? (
          <>
            <h2 className="sr-only">College results</h2>
            <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {results.slice(0, visible).map((c) => <DirectoryCard key={c.id} college={c} />)}
            </div>
            {visible < results.length && (
              <div className="mt-10 text-center">
                <Button variant="ghost" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more colleges</Button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-6">
            <EmptyState
              icon={SearchX}
              title="No colleges match these filters"
              description={f.fee && f.fee !== "not-provided" ? "No record has a verified fee yet, so fee filters return nothing until verified fees are added." : "Try removing a filter or searching a different word."}
              action={<Button variant="ghost" onClick={clearAll}>Clear all filters</Button>}
            />
          </div>
        )}
      </div>
    </div>
  );
}
