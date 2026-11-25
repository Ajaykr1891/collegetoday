"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { SelectInput } from "@/components/ui/Controls";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { Button } from "@/components/ui/Button";
import { demoEnquiries, type DemoEnquiry } from "@/data/demo/student";
import { statusMap, type StatusKey } from "@/lib/status";
import { formatDate } from "@/lib/format";

const columns: Column<DemoEnquiry>[] = [
  { key: "college", header: "College", sortValue: (r) => r.college, cell: (r) => <Link href={`/colleges/${r.slug}`} className="font-bold text-navy-900 hover:underline">{r.college}</Link> },
  { key: "course", header: "Course", sortValue: (r) => r.course, cell: (r) => r.course },
  { key: "date", header: "Sent", sortValue: (r) => r.date, cell: (r) => formatDate(r.date) },
  { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status} /> },
  { key: "counsellor", header: "Counsellor", sortValue: (r) => r.counsellor, cell: (r) => r.counsellor },
];

const filters: StatusKey[] = ["NEW", "CONTACTED", "COUNSELLING", "NOT_INTERESTED"];

export function EnquiriesTable() {
  const [filter, setFilter] = useState<StatusKey | "ALL">("ALL");
  const rows = demoEnquiries.filter((e) => filter === "ALL" || e.status === filter);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Sample enquiries <DemoBadge /></p>
        <div className="w-full sm:w-56">
          <SelectInput aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value as StatusKey | "ALL")}>
            <option value="ALL">All statuses</option>
            {filters.map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}
          </SelectInput>
        </div>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(r) => r.id}
        caption="Your enquiries (demo)"
        pageSize={6}
        empty={<EmptyState icon={MessageSquare} title="No enquiries match" description="Try another status, or send a new enquiry from a college page." action={<Button href="/colleges">Explore colleges</Button>} />}
      />
    </div>
  );
}
