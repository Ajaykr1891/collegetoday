"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { SearchInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { EmptyState } from "@/components/ui/EmptyState";
import { paymentRecords, type PaymentRecord } from "@/data/demo/admin";
import { formatDate, formatInr } from "@/lib/format";

const columns: Column<PaymentRecord>[] = [
  { key: "date", header: "Date received", sortValue: (r) => r.date, cell: (r) => formatDate(r.date) },
  { key: "ref", header: "Reference", sortValue: (r) => r.reference, cell: (r) => <span className="font-bold text-navy-900">{r.reference}</span> },
  { key: "college", header: "College", sortValue: (r) => r.college, cell: (r) => r.college },
  { key: "commission", header: "Commission", cell: (r) => r.commissionId },
  { key: "amount", header: "Amount (Demo)", sortValue: (r) => r.amount, className: "text-right", cell: (r) => formatInr(r.amount) },
];

export function CommissionRecords() {
  const [q, setQ] = useState("");
  const rows = paymentRecords.filter((r) => `${r.reference} ${r.college} ${r.commissionId}`.toLowerCase().includes(q.trim().toLowerCase()));
  const total = rows.reduce((s, r) => s + r.amount, 0);

  return (
    <div className="space-y-6">
      <Alert variant="info" title="This is the payment ledger">Every row is a payment that was recorded with a date and a reference. A commission with no row here has not been received.</Alert>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Sample ledger <DemoBadge /></p>
        <Button variant="ghost" disabled><Download className="h-4 w-4" aria-hidden /> Export (not in demo)</Button>
      </div>
      <SearchInput aria-label="Search payment records" placeholder="Search reference, college or commission" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-md" />
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Commission payment records (demo)" pageSize={10} empty={<EmptyState title="No payment records" description="Nothing matches. Payments appear here once they are recorded." />} />
      <p className="text-right text-sm font-bold text-navy-900">Total shown (Demo): {formatInr(total)}</p>
    </div>
  );
}
