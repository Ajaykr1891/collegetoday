"use client";

import Link from "next/link";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DemoBadge } from "@/components/ui/Demo";
import { applicationSteps, demoApplications, type DemoApplication } from "@/data/demo/student";
import { formatDate } from "@/lib/format";

const columns: Column<DemoApplication>[] = [
  { key: "college", header: "College", sortValue: (r) => r.college, cell: (r) => <span className="font-bold text-navy-900">{r.college}</span> },
  { key: "course", header: "Course", sortValue: (r) => r.course, cell: (r) => r.course },
  { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status} /> },
  { key: "progress", header: "Progress", sortValue: (r) => r.currentStep, cell: (r) => <div className="w-36"><ProgressBar value={((r.currentStep + 1) / applicationSteps.length) * 100} label={applicationSteps[r.currentStep]} /></div> },
  { key: "updated", header: "Updated", sortValue: (r) => r.updated, cell: (r) => formatDate(r.updated) },
  { key: "track", header: "", className: "text-right", cell: (r) => <Link href={`/student/applications/${r.id}`} className="text-sm font-bold text-navy-900 hover:text-saffron-700">Track →</Link> },
];

export function ApplicationsTable() {
  return (
    <div>
      <p className="mb-5 flex items-center gap-2 text-sm text-navy-600">Sample applications <DemoBadge /></p>
      <DataTable columns={columns} rows={demoApplications} rowKey={(r) => r.id} caption="Your applications (demo)" pageSize={6} />
    </div>
  );
}
