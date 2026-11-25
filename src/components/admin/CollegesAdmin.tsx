"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, SearchX } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { SearchInput, SelectInput } from "@/components/ui/Controls";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { colleges, demoColleges } from "@/data/colleges";
import { agreements } from "@/data/demo/admin";
import type { College } from "@/types";

// Real imported listings plus the fictional sample colleges that have demo agreements.
const all: College[] = [...demoColleges, ...colleges];
const states = Array.from(new Set(all.map((c) => c.state))).sort();
const agreementFor = (c: College) => agreements.find((a) => a.college === c.name);

export function CollegesAdmin() {
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [agreement, setAgreement] = useState("");

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return all.filter(
      (c) =>
        (!query || `${c.name} ${c.city}`.toLowerCase().includes(query)) &&
        (!state || c.state === state) &&
        (!agreement || (agreement === "yes" ? Boolean(agreementFor(c)) : !agreementFor(c))),
    );
  }, [q, state, agreement]);

  const columns: Column<College>[] = [
    { key: "name", header: "College", sortValue: (r) => r.name, cell: (r) => <Link href={`/admin/colleges/${r.slug}`} className="font-bold text-navy-900 hover:underline">{r.name}</Link> },
    { key: "place", header: "Location", sortValue: (r) => `${r.state}${r.city}`, cell: (r) => `${r.city}, ${r.state}` },
    { key: "type", header: "Type", sortValue: (r) => r.type, cell: (r) => r.type },
    { key: "verify", header: "Verification", cell: () => <Badge tone="gray">Unverified</Badge> },
    {
      key: "agreement", header: "Agreement", sortValue: (r) => agreementFor(r)?.status ?? "",
      cell: (r) => {
        const a = agreementFor(r);
        return a ? <span className="inline-flex items-center gap-2"><Badge tone={a.status === "ACTIVE" ? "green" : "orange"}>{a.status === "ACTIVE" ? "Active" : a.status === "PENDING" ? "Pending" : "Ended"}</Badge><DemoBadge /></span> : <Badge tone="gray">None</Badge>;
      },
    },
    { key: "source", header: "Source", cell: (r) => <span className="text-xs text-navy-600">{r.sample ? "DEMO data" : r.source ?? "Not recorded"}</span> },
    { key: "actions", header: "", className: "text-right", cell: (r) => <DropdownMenu label={`Actions for ${r.name}`} items={[{ label: "Edit college", href: `/admin/colleges/${r.slug}` }, { label: "View public page", href: `/colleges/${r.slug}` }]} /> },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-navy-600">{all.length} colleges. Imported lists are unverified until a person checks them. Only a college with an active, signed agreement may be shown as a partner.</p>
        <Button href="/admin/colleges/new"><Plus className="h-4 w-4" aria-hidden /> Add college</Button>
      </div>
      <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-card sm:grid-cols-[1fr_14rem_14rem]">
        <SearchInput aria-label="Search colleges" placeholder="Search by college or city" value={q} onChange={(e) => setQ(e.target.value)} />
        <SelectInput aria-label="Filter by state" value={state} onChange={(e) => setState(e.target.value)}>
          <option value="">All states</option>
          {states.map((s) => <option key={s}>{s}</option>)}
        </SelectInput>
        <SelectInput aria-label="Filter by agreement" value={agreement} onChange={(e) => setAgreement(e.target.value)}>
          <option value="">Any agreement</option><option value="yes">Has agreement</option><option value="no">No agreement</option>
        </SelectInput>
      </div>
      <p className="mt-5 text-sm text-navy-500" aria-live="polite">{rows.length} shown</p>
      <div className="mt-3">
        <DataTable columns={columns} rows={rows} rowKey={(r) => r.slug} caption="Colleges" pageSize={10} empty={<EmptyState icon={SearchX} title="No colleges match" description="Try a different search or filter." />} />
      </div>
    </div>
  );
}
