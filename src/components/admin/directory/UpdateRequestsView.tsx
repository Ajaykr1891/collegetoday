"use client";

import { useState } from "react";
import Link from "next/link";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/Demo";
import { updateRequests, type UpdateRequest } from "@/data/directory/admin-demo";
import { formatDate, getDirectoryCollegeById } from "@/data/directory/queries";

const tone = { PENDING: "orange", APPROVED: "green", REJECTED: "gray" } as const;
const label = { PENDING: "Pending", APPROVED: "Approved", REJECTED: "Rejected" } as const;

/**
 * Change requests from colleges or students. A request without evidence can be rejected or sent back,
 * but cannot be approved: public details change only when there is something to check them against.
 */
export function UpdateRequestsView() {
  const [status, setStatus] = useState<Record<string, UpdateRequest["status"]>>({});
  const [note, setNote] = useState("");

  const rows = updateRequests.map((r) => ({ ...r, status: status[r.id] ?? r.status }));

  function approve(r: UpdateRequest) {
    if (!r.hasEvidence) {
      setNote(`${r.id} has no evidence attached. Ask for a document or official page before approving.`);
      return;
    }
    setStatus((s) => ({ ...s, [r.id]: "APPROVED" }));
    setNote(`${r.id} approved. Demo only: the record was not changed.`);
  }

  const columns: Column<UpdateRequest>[] = [
    { key: "id", header: "Request", sortValue: (r) => r.id, cell: (r) => <span className="font-bold text-navy-900">{r.id}</span> },
    { key: "college", header: "Institution", sortValue: (r) => r.collegeId, cell: (r) => { const c = getDirectoryCollegeById(r.collegeId); return c ? <Link href={`/admin/directory/${c.id}/edit`} className="font-semibold text-navy-900 hover:underline">{c.name} <DemoBadge /></Link> : r.collegeId; } },
    { key: "change", header: "Requested change", cell: (r) => <span><span className="font-semibold">{r.field}</span><span className="block text-xs text-navy-700">{r.summary}</span><span className="block text-xs text-navy-600">From: {r.requestedBy}</span></span> },
    { key: "received", header: "Received", sortValue: (r) => r.receivedOn, cell: (r) => formatDate(r.receivedOn) },
    {
      key: "status", header: "Status", sortValue: (r) => r.status,
      cell: (r) => (
        <span className="flex flex-col items-start gap-1.5">
          <Badge tone={tone[r.status]}>{label[r.status]}</Badge>
          <Badge tone={r.hasEvidence ? "green" : "red"}>{r.hasEvidence ? "Evidence attached" : "No evidence"}</Badge>
        </span>
      ),
    },
    {
      key: "actions", header: "", className: "text-right",
      cell: (r) => r.status === "PENDING" ? (
        <span className="inline-flex flex-col items-end gap-2">
          <Button variant="secondary" onClick={() => approve(r)}>Approve<span className="sr-only"> {r.id}</span></Button>
          <Button variant="ghost" onClick={() => { setStatus((s) => ({ ...s, [r.id]: "REJECTED" })); setNote(`${r.id} rejected. Demo only.`); }}>Reject<span className="sr-only"> {r.id}</span></Button>
        </span>
      ) : null,
    },
  ];

  return (
    <div>
      <p className="text-sm text-navy-600">{rows.filter((r) => r.status === "PENDING").length} waiting for a decision.</p>
      <p className="mt-2 text-sm text-navy-500" aria-live="polite">{note}</p>
      <div className="mt-3"><DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="College update requests" pageSize={10} /></div>
    </div>
  );
}
