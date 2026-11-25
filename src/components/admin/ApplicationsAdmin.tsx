"use client";

import { useState } from "react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectInput } from "@/components/ui/Controls";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { adminApplications, counsellors, type AdminApplication } from "@/data/demo/admin";
import { statusMap, type StatusKey } from "@/lib/status";
import { formatDate } from "@/lib/format";

const appStatuses: StatusKey[] = ["DRAFT", "SUBMITTED", "IN_REVIEW", "OFFER", "REJECTED"];

export function ApplicationsAdmin() {
  const [rows, setRows] = useState<AdminApplication[]>(adminApplications);
  const [status, setStatus] = useState("");
  const [who, setWho] = useState("");
  const [target, setTarget] = useState<AdminApplication | null>(null);
  const [next, setNext] = useState<StatusKey>("DRAFT");
  const [note, setNote] = useState("");

  const shown = rows.filter((r) => (!status || r.status === status) && (!who || r.counsellor === who));

  const columns: Column<AdminApplication>[] = [
    { key: "id", header: "Application", sortValue: (r) => r.id, cell: (r) => <span className="font-bold text-navy-900">{r.id}</span> },
    { key: "student", header: "Student", sortValue: (r) => r.student, cell: (r) => r.student },
    { key: "college", header: "College", sortValue: (r) => r.college, cell: (r) => r.college },
    { key: "course", header: "Course", cell: (r) => r.course },
    { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status} /> },
    { key: "counsellor", header: "Counsellor", sortValue: (r) => r.counsellor, cell: (r) => r.counsellor },
    { key: "updated", header: "Updated", sortValue: (r) => r.updated, cell: (r) => formatDate(r.updated) },
    { key: "actions", header: "", className: "text-right", cell: (r) => <DropdownMenu label={`Actions for ${r.id}`} items={[{ label: "Update status", onSelect: () => { setTarget(r); setNext(r.status); } }]} /> },
  ];

  return (
    <div>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_14rem_14rem]">
        <p className="flex items-center gap-2 self-center text-sm text-navy-600">Sample applications <DemoBadge /></p>
        <SelectInput aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {appStatuses.map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}
        </SelectInput>
        <SelectInput aria-label="Filter by counsellor" value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="">All counsellors</option>
          {counsellors.map((c) => <option key={c.id}>{c.name}</option>)}
        </SelectInput>
      </div>
      <DataTable columns={columns} rows={shown} rowKey={(r) => r.id} caption="Applications (demo)" pageSize={8} />
      <Modal
        open={target !== null}
        onClose={() => setTarget(null)}
        title="Update application status"
        description={target ? `${target.id} · ${target.student} · ${target.college}` : undefined}
        footer={<><Button variant="ghost" onClick={() => setTarget(null)}>Cancel</Button><Button onClick={() => { if (target) { setRows((all) => all.map((r) => (r.id === target.id ? { ...r, status: next } : r))); setNote(`${target.id} set to ${statusMap[next].label} for this visit only.`); setTarget(null); } }}>Update (demo)</Button></>}
      >
        <SelectInput aria-label="New status" value={next} onChange={(e) => setNext(e.target.value as StatusKey)}>
          {appStatuses.map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}
        </SelectInput>
        <p className="mt-3 text-xs text-navy-500">An offer comes from the college. Only record it after the college has confirmed it.</p>
      </Modal>
      {note && <div className="mt-4"><Alert variant="demo" title="Demo only">{note}</Alert></div>}
    </div>
  );
}
