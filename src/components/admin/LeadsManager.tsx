"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SearchX } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SearchInput, SelectInput } from "@/components/ui/Controls";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { PriorityBadge } from "./PriorityBadge";
import { counsellors } from "@/data/demo/admin";
import { demoLeads, type DemoLead } from "@/data/demo/leads";
import { statusMap, type StatusKey } from "@/lib/status";
import { formatDate } from "@/lib/format";

const unique = (f: (l: DemoLead) => string) => Array.from(new Set(demoLeads.map(f))).sort();
const statuses = Object.keys(statusMap).filter((k) => ["NEW", "CONTACTED", "INTERESTED", "COUNSELLING", "APPLICATION", "ADMITTED", "LOST", "NOT_INTERESTED"].includes(k)) as StatusKey[];

function Filter({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: Array<[string, string]> }) {
  return (
    <SelectInput aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}: all</option>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </SelectInput>
  );
}

export function LeadsManager() {
  const [q, setQ] = useState("");
  const [f, setF] = useState({ status: "", course: "", state: "", city: "", source: "", counsellor: "", priority: "" });
  const [assign, setAssign] = useState<Record<string, string>>({});
  const [target, setTarget] = useState<DemoLead | null>(null);
  const [choice, setChoice] = useState("");
  const [note, setNote] = useState("");

  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));
  const counsellorOf = (l: DemoLead) => assign[l.id] ?? l.counsellor;

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    return demoLeads.filter((l) =>
      (!query || `${l.name} ${l.course} ${l.city} ${l.id}`.toLowerCase().includes(query)) &&
      (!f.status || l.status === f.status) && (!f.course || l.course === f.course) && (!f.state || l.state === f.state) &&
      (!f.city || l.city === f.city) && (!f.source || l.source === f.source) && (!f.priority || l.priority === f.priority) &&
      (!f.counsellor || counsellorOf(l) === f.counsellor),
    );
  }, [q, f, assign]);

  const columns: Column<DemoLead>[] = [
    { key: "name", header: "Student", sortValue: (r) => r.name, cell: (r) => <Link href={`/admin/leads/${r.id}`} className="font-bold text-navy-900 hover:underline">{r.name}</Link> },
    { key: "course", header: "Course", sortValue: (r) => r.course, cell: (r) => r.course },
    { key: "city", header: "Location", sortValue: (r) => r.city, cell: (r) => `${r.city}, ${r.state}` },
    { key: "source", header: "Source", sortValue: (r) => r.source, cell: (r) => r.source },
    { key: "priority", header: "Priority", sortValue: (r) => ({ High: 0, Medium: 1, Low: 2 })[r.priority], cell: (r) => <PriorityBadge priority={r.priority} /> },
    { key: "followUp", header: "Follow-up", sortValue: (r) => r.followUp, cell: (r) => formatDate(r.followUp) },
    { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status} /> },
    { key: "counsellor", header: "Counsellor", sortValue: (r) => counsellorOf(r), cell: (r) => counsellorOf(r) },
    {
      key: "actions", header: "", className: "text-right",
      cell: (r) => <DropdownMenu label={`Actions for ${r.name}`} items={[{ label: "View lead", href: `/admin/leads/${r.id}` }, { label: "Assign counsellor", onSelect: () => { setTarget(r); setChoice(counsellorOf(r)); } }]} />,
    },
  ];

  const clear = () => { setQ(""); setF({ status: "", course: "", state: "", city: "", source: "", counsellor: "", priority: "" }); };
  const active = q || Object.values(f).some(Boolean);

  return (
    <div>
      <p className="mb-4 flex items-center gap-2 text-sm text-navy-600">Sample leads <DemoBadge /> Assigning only changes this page until you refresh.</p>
      <div className="rounded-3xl bg-white p-4 shadow-card">
        <SearchInput aria-label="Search leads" placeholder="Search by name, course, city or lead ID" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Filter label="Status" value={f.status} onChange={set("status")} options={statuses.map((s) => [s, statusMap[s].label])} />
          <Filter label="Course" value={f.course} onChange={set("course")} options={unique((l) => l.course).map((v) => [v, v])} />
          <Filter label="State" value={f.state} onChange={set("state")} options={unique((l) => l.state).map((v) => [v, v])} />
          <Filter label="City" value={f.city} onChange={set("city")} options={unique((l) => l.city).map((v) => [v, v])} />
          <Filter label="Source" value={f.source} onChange={set("source")} options={unique((l) => l.source).map((v) => [v, v])} />
          <Filter label="Counsellor" value={f.counsellor} onChange={set("counsellor")} options={counsellors.map((c) => [c.name, c.name])} />
          <Filter label="Priority" value={f.priority} onChange={set("priority")} options={[["High", "High"], ["Medium", "Medium"], ["Low", "Low"]]} />
          {active && <Button variant="ghost" onClick={clear}>Clear filters</Button>}
        </div>
      </div>

      <p className="mt-5 text-sm text-navy-500" aria-live="polite">{rows.length} of {demoLeads.length} leads</p>
      <div className="mt-3">
        <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Leads (demo)" pageSize={8} empty={<EmptyState icon={SearchX} title="No leads match" description="Try removing a filter." action={<Button variant="ghost" onClick={clear}>Clear filters</Button>} />} />
      </div>

      <Modal
        open={target !== null}
        onClose={() => { setTarget(null); setNote(""); }}
        title="Assign counsellor"
        description={target ? `${target.name} · ${target.course}` : undefined}
        footer={<><Button variant="ghost" onClick={() => { setTarget(null); setNote(""); }}>Cancel</Button><Button onClick={() => { if (target && choice) { setAssign((a) => ({ ...a, [target.id]: choice })); setNote(`Assigned to ${choice} for this visit only.`); setTarget(null); } }} disabled={!choice}>Assign (demo)</Button></>}
      >
        <SelectInput aria-label="Counsellor" value={choice} onChange={(e) => setChoice(e.target.value)}>
          <option value="">Choose a counsellor</option>
          {counsellors.filter((c) => c.active).map((c) => <option key={c.id}>{c.name}</option>)}
        </SelectInput>
        <p className="mt-3 text-xs text-navy-500">Inactive counsellors are not listed.</p>
      </Modal>
      {note && <div className="mt-4"><Alert variant="demo" title="Demo only">{note}</Alert></div>}
    </div>
  );
}
