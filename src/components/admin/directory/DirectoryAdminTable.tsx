"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, SearchX } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu, type MenuItem } from "@/components/ui/DropdownMenu";
import { SearchInput, SelectInput } from "@/components/ui/Controls";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { VerificationBadge, verificationStatuses, verificationLabel } from "@/components/directory/VerificationBadge";
import { directoryColleges } from "@/data/directory/colleges";
import { completenessPercent, formatDate, isPrivate, isUniversity, uniqueSorted } from "@/data/directory/queries";
import type { DirectoryCollege } from "@/types/directory";

type Scope = "all" | "private" | "universities";
type Patch = Partial<Pick<DirectoryCollege, "active" | "ownership" | "kind">>;

const scopeFilter: Record<Scope, (c: DirectoryCollege) => boolean> = {
  all: () => true,
  private: isPrivate,
  universities: (c) => isUniversity(c) && isPrivate(c),
};

/**
 * Admin list of directory records. Activate, deactivate, mark private and mark university/college
 * work on this page only (DEMO): nothing is saved, and a refresh resets the list.
 */
export function DirectoryAdminTable({ scope }: { scope: Scope }) {
  const [edits, setEdits] = useState<Record<string, Patch>>({});
  const [note, setNote] = useState("");
  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [status, setStatus] = useState("");
  const [listing, setListing] = useState("");

  const base = useMemo(() => directoryColleges.filter(scopeFilter[scope]), [scope]);
  const merged = useMemo(() => base.map((c) => ({ ...c, ...edits[c.id] })), [base, edits]);
  const states = useMemo(() => uniqueSorted(base.map((c) => c.state)), [base]);

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return merged.filter(
      (c) =>
        (!query || `${c.name} ${c.city} ${c.id}`.toLowerCase().includes(query)) &&
        (!state || c.state === state) &&
        (!status || c.verification.status === status) &&
        (!listing || (listing === "active" ? c.active : !c.active)),
    );
  }, [merged, q, state, status, listing]);

  const change = (c: DirectoryCollege, patch: Patch, message: string) => {
    setEdits((e) => ({ ...e, [c.id]: { ...e[c.id], ...patch } }));
    setNote(`${message} (${c.name}). Demo only: nothing was saved.`);
  };

  const menu = (c: DirectoryCollege): MenuItem[] => [
    { label: "Edit record", href: `/admin/directory/${c.id}/edit` },
    ...(c.active ? [{ label: "View public page", href: `/college/${c.slug}` }] : []),
    { label: c.active ? "Deactivate listing" : "Activate listing", onSelect: () => change(c, { active: !c.active }, c.active ? "Listing deactivated" : "Listing activated") },
    ...(isPrivate(c) ? [] : [{ label: "Mark as private", onSelect: () => change(c, { ownership: "Private" }, "Marked as private") }]),
    isUniversity(c)
      ? { label: "Mark as college", onSelect: () => change(c, { kind: "College" }, "Marked as a college") }
      : { label: "Mark as university", onSelect: () => change(c, { kind: "University" }, "Marked as a university") },
    { label: "Open verification", href: "/admin/directory/verification" },
  ];

  const columns: Column<DirectoryCollege>[] = [
    {
      key: "name", header: "Institution", sortValue: (r) => r.name,
      cell: (r) => (
        <span>
          <Link href={`/admin/directory/${r.id}/edit`} className="font-bold text-navy-900 hover:underline">{r.name}</Link>
          <span className="mt-0.5 flex items-center gap-2 text-xs text-navy-600">{r.id} {r.isDemo && <DemoBadge />}</span>
        </span>
      ),
    },
    { key: "place", header: "Location", sortValue: (r) => `${r.state}${r.city}`, cell: (r) => `${r.city}, ${r.state}` },
    { key: "kind", header: "Type", sortValue: (r) => r.kind, cell: (r) => <span>{r.kind}<span className="block text-xs text-navy-600">{r.ownership}</span></span> },
    { key: "verify", header: "Verification", sortValue: (r) => r.verification.status, cell: (r) => <VerificationBadge status={r.verification.status} demo={r.isDemo} /> },
    { key: "listing", header: "Listing", sortValue: (r) => (r.active ? 1 : 0), cell: (r) => <Badge tone={r.active ? "green" : "gray"}>{r.active ? "Active" : "Inactive"}</Badge> },
    { key: "complete", header: "Complete", sortValue: (r) => completenessPercent(r), cell: (r) => `${completenessPercent(r)}%` },
    { key: "updated", header: "Updated", sortValue: (r) => r.updatedOn, cell: (r) => formatDate(r.updatedOn) },
    { key: "actions", header: "", className: "text-right", cell: (r) => <DropdownMenu label={`Actions for ${r.name}`} items={menu(r)} /> },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-navy-600">
          {base.length} record{base.length === 1 ? "" : "s"} in this list. A listing is public only when it is active, and its verification badge always shows on the public page.
        </p>
        <Button href="/admin/directory/new"><Plus className="h-4 w-4" aria-hidden /> Add college</Button>
      </div>
      <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-[1fr_12rem_12rem_12rem]">
        <SearchInput aria-label="Search the directory" placeholder="Search by name, city or ID" value={q} onChange={(e) => setQ(e.target.value)} />
        <SelectInput aria-label="Filter by state" value={state} onChange={(e) => setState(e.target.value)}>
          <option value="">All states</option>
          {states.map((s) => <option key={s}>{s}</option>)}
        </SelectInput>
        <SelectInput aria-label="Filter by verification" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Any verification</option>
          {verificationStatuses.map((s) => <option key={s} value={s}>{verificationLabel(s)}</option>)}
        </SelectInput>
        <SelectInput aria-label="Filter by listing status" value={listing} onChange={(e) => setListing(e.target.value)}>
          <option value="">Active and inactive</option>
          <option value="active">Active only</option>
          <option value="inactive">Inactive only</option>
        </SelectInput>
      </div>
      <p className="mt-5 text-sm text-navy-500" aria-live="polite">{note || `${rows.length} shown`}</p>
      <div className="mt-3">
        <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="College directory records" pageSize={10} empty={<EmptyState icon={SearchX} title="No records match" description="Try a different search or filter." />} />
      </div>
    </div>
  );
}
