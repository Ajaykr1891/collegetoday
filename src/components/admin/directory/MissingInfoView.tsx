"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileWarning } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { SearchInput, SelectInput } from "@/components/ui/Controls";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatCard } from "@/components/ui/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { directoryColleges } from "@/data/directory/colleges";
import { completenessChecks, completenessPercent, missingFields } from "@/data/directory/queries";
import type { DirectoryCollege } from "@/types/directory";

/** Records with gaps, so editors know what to chase. Gaps are never filled with guesses. */
export function MissingInfoView() {
  const [q, setQ] = useState("");
  const [field, setField] = useState("");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return directoryColleges.filter((c) => (!query || `${c.name} ${c.city}`.toLowerCase().includes(query)) && (!field || missingFields(c).some((m) => m.key === field)));
  }, [q, field]);

  const average = Math.round(directoryColleges.reduce((sum, c) => sum + completenessPercent(c), 0) / directoryColleges.length);
  const fully = directoryColleges.filter((c) => missingFields(c).length === 0).length;
  const mostMissing = completenessChecks
    .map((k) => ({ label: k.label, n: directoryColleges.filter((c) => missingFields(c).some((m) => m.key === k.key)).length }))
    .sort((a, b) => b.n - a.n)[0];

  const columns: Column<DirectoryCollege>[] = [
    { key: "name", header: "Institution", sortValue: (r) => r.name, cell: (r) => <span><Link href={`/admin/directory/${r.id}/edit`} className="font-bold text-navy-900 hover:underline">{r.name}</Link><span className="mt-0.5 flex items-center gap-2 text-xs text-navy-600">{r.city}, {r.state} {r.isDemo && <DemoBadge />}</span></span> },
    { key: "pct", header: "Complete", sortValue: (r) => completenessPercent(r), cell: (r) => <div className="min-w-32"><ProgressBar value={completenessPercent(r)} label={`${r.name} is ${completenessPercent(r)} percent complete`} /><span className="text-xs text-navy-600">{completenessPercent(r)}%</span></div> },
    { key: "count", header: "Gaps", sortValue: (r) => missingFields(r).length, cell: (r) => missingFields(r).length },
    {
      key: "missing", header: "Missing",
      cell: (r) => {
        const m = missingFields(r);
        return <span className="text-xs text-navy-700">{m.slice(0, 4).map((x) => x.label).join(", ")}{m.length > 4 ? ` and ${m.length - 4} more` : ""}</span>;
      },
    },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Average completeness" value={`${average}%`} icon={FileWarning} hint="across all records" demo />
        <StatCard label="Fully complete" value={fully} hint="no gaps" demo />
        <StatCard label="Most common gap" value={mostMissing.label} hint={`${mostMissing.n} records`} demo />
      </div>
      <div className="mt-6 grid gap-3 rounded-3xl bg-white p-4 shadow-card sm:grid-cols-[1fr_16rem]">
        <SearchInput aria-label="Search records" placeholder="Search by name or city" value={q} onChange={(e) => setQ(e.target.value)} />
        <SelectInput aria-label="Filter by missing field" value={field} onChange={(e) => setField(e.target.value)}>
          <option value="">Any missing field</option>
          {completenessChecks.map((k) => <option key={k.key} value={k.key}>Missing: {k.label}</option>)}
        </SelectInput>
      </div>
      <p className="mt-5 text-sm text-navy-500" aria-live="polite">{rows.length} shown</p>
      <div className="mt-3"><DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Records with missing information" pageSize={10} empty={<EmptyState title="No records match" />} /></div>
    </div>
  );
}
