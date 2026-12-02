"use client";

import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { importHistory, type ImportRun } from "@/data/directory/admin-demo";
import { formatDate } from "@/data/directory/queries";

/** Real imports only. Previews made in the import wizard are never added here. */
export function ImportHistoryView() {
  const columns: Column<ImportRun>[] = [
    { key: "id", header: "Import", sortValue: (r) => r.id, cell: (r) => <span className="font-bold text-navy-900">{r.id}</span> },
    { key: "source", header: "Source", sortValue: (r) => r.source, cell: (r) => <span>{r.source}<span className="block text-xs text-navy-600">{r.file}</span></span> },
    { key: "date", header: "Source date", sortValue: (r) => r.sourceDate ?? "", cell: (r) => formatDate(r.sourceDate) },
    { key: "records", header: "Records", sortValue: (r) => r.records, cell: (r) => r.records },
    { key: "method", header: "Method", cell: (r) => r.method },
    { key: "status", header: "Status", cell: (r) => <Badge tone="green">{r.status}</Badge> },
    { key: "note", header: "Note", cell: (r) => <span className="text-xs text-navy-700">{r.note}</span> },
  ];
  return (
    <div className="space-y-5">
      <Alert variant="info" title="Only real imports are listed">One import has been made so far. Previews in the import wizard are not saved, so they never appear here.</Alert>
      <DataTable columns={columns} rows={importHistory} rowKey={(r) => r.id} caption="Import history" pageSize={10} />
    </div>
  );
}
