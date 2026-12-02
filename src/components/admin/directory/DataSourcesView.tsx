"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { Checkbox, SelectInput, TextArea, TextInput } from "@/components/ui/Controls";
import { Alert } from "@/components/ui/Alert";
import { dataSources, type DataSource } from "@/data/directory/admin-demo";

const groups = ["Government directory", "Professional council", "University directory", "State directory", "College website", "Authorised integration"];
const isHttps = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.trim());

/**
 * Where directory data is allowed to come from. Each source states how it is accessed and under which terms.
 * A source is “manual CSV only” until the owner confirms that an official feed or written permission exists.
 */
export function DataSourcesView() {
  const [extra, setExtra] = useState<DataSource[]>([]);
  const [open, setOpen] = useState(false);
  const [v, setV] = useState({ name: "", group: groups[0], url: "", terms: "", permission: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");

  const rows = [...dataSources, ...extra];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (v.name.trim().length < 3) n.name = "Enter the source name.";
    if (v.url.trim() && !isHttps(v.url)) n.url = "Use a full https:// address, or leave it blank.";
    if (v.terms.trim().length < 5) n.terms = "Note the terms of use or permission that apply.";
    if (!v.permission) n.permission = "Confirm that you are allowed to use this source.";
    setErrors(n);
    if (Object.keys(n).length) return;
    setExtra((s) => [...s, { id: `SRC-${rows.length + 1}`, name: v.name.trim(), group: v.group, access: "Manual CSV import. A public data feed has not been confirmed.", terms: v.terms.trim(), status: "NOT_CONNECTED", recordsImported: 0, note: v.url.trim() ? `Page: ${v.url.trim()}` : "Page address not recorded." }]);
    setNote(`${v.name.trim()} added to this list. Demo only: it was not saved.`);
    setOpen(false);
    setV({ name: "", group: groups[0], url: "", terms: "", permission: false });
  }

  const columns: Column<DataSource>[] = [
    { key: "name", header: "Source", sortValue: (r) => r.name, cell: (r) => <span><span className="font-bold text-navy-900">{r.name}</span><span className="block text-xs text-navy-600">{r.group}</span></span> },
    { key: "access", header: "How data may be obtained", cell: (r) => <span className="text-sm">{r.access}</span> },
    { key: "terms", header: "Terms", cell: (r) => <span className="text-xs text-navy-700">{r.terms}</span> },
    { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <Badge tone={r.status === "IMPORTED" ? "green" : "gray"}>{r.status === "IMPORTED" ? "Imported" : "Not connected"}</Badge> },
    { key: "records", header: "Records", sortValue: (r) => r.recordsImported, cell: (r) => r.recordsImported },
    { key: "note", header: "Notes", cell: (r) => <span className="text-xs text-navy-700">{r.note}</span> },
  ];

  return (
    <div>
      <Alert variant="warning" title="No automatic copying">Do not assume a source has a public API. Until the owner confirms an official feed or written permission, every source is used by manual CSV or by hand, and websites are never scraped against their terms.</Alert>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-navy-600">{rows.length} sources. Data older than 12 months is flagged Outdated, never treated as current.</p>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" aria-hidden /> Add source</Button>
      </div>
      <p className="mt-3 text-sm text-navy-500" aria-live="polite">{note}</p>
      <div className="mt-3"><DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Data sources" pageSize={8} /></div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add a data source" description="Record how and under which terms data may be used."
        footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit" form="ds-form">Add source (demo)</Button></>}>
        <form id="ds-form" onSubmit={submit} noValidate className="space-y-4">
          <Field id="ds-name" label="Source name" error={errors.name}><TextInput id="ds-name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errors.name} /></Field>
          <Field id="ds-group" label="Kind of source"><SelectInput id="ds-group" value={v.group} onChange={(e) => setV({ ...v, group: e.target.value })}>{groups.map((g) => <option key={g}>{g}</option>)}</SelectInput></Field>
          <Field id="ds-url" label="Official page address" error={errors.url}><TextInput id="ds-url" placeholder="https://" value={v.url} onChange={(e) => setV({ ...v, url: e.target.value })} error={errors.url} /></Field>
          <Field id="ds-terms" label="Terms of use or permission" error={errors.terms}><TextArea id="ds-terms" rows={3} value={v.terms} onChange={(e) => setV({ ...v, terms: e.target.value })} error={errors.terms} /></Field>
          <Checkbox id="ds-permission" label="I have checked that we may use data from this source." checked={v.permission} onChange={(e) => setV({ ...v, permission: e.target.checked })} error={errors.permission} />
        </form>
      </Modal>
    </div>
  );
}
