"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { Checkbox, SelectInput, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { agreements as seed, type Agreement } from "@/data/demo/admin";
import { demoColleges } from "@/data/colleges";
import { formatDate, formatInr } from "@/lib/format";

const blank = { college: "", reference: "", type: "Percentage" as "Percentage" | "Fixed", value: "", start: "", end: "", signed: false };

/** The public "partner" label is allowed only for an ACTIVE agreement with a signed copy on file. */
const partnerAllowed = (a: Agreement) => a.status === "ACTIVE" && a.signedOnFile;

export function PartnershipsAdmin() {
  const [rows, setRows] = useState<Agreement[]>(seed);
  const [open, setOpen] = useState(false);
  const [v, setV] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const close = () => { setOpen(false); setV(blank); setErrors({}); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (!v.college) n.college = "Choose a college.";
    if (!v.reference.trim()) n.reference = "Enter the agreement reference.";
    const val = Number(v.value);
    if (!v.value.trim() || !Number.isFinite(val) || val <= 0) n.value = "Enter an amount or percentage above 0.";
    else if (v.type === "Percentage" && val > 100) n.value = "A percentage cannot be more than 100.";
    if (!v.start) n.start = "Enter the start date.";
    if (!v.end) n.end = "Enter the end date.";
    else if (v.start && v.end <= v.start) n.end = "End date must be after the start date.";
    setErrors(n);
    if (Object.keys(n).length) return;
    setRows((r) => [...r, { id: `AGR-${r.length + 1}`, college: v.college, reference: v.reference.trim(), status: v.signed ? "ACTIVE" : "PENDING", start: v.start, end: v.end, commissionType: v.type, commissionValue: val, signedOnFile: v.signed }]);
    close();
  }

  const columns: Column<Agreement>[] = [
    { key: "college", header: "College", sortValue: (r) => r.college, cell: (r) => <span className="font-bold text-navy-900">{r.college}</span> },
    { key: "ref", header: "Reference", cell: (r) => r.reference },
    { key: "term", header: "Term", sortValue: (r) => r.start, cell: (r) => `${formatDate(r.start)} to ${formatDate(r.end)}` },
    { key: "commission", header: "Commission", cell: (r) => (r.commissionType === "Percentage" ? `${r.commissionValue}%` : formatInr(r.commissionValue)) },
    { key: "signed", header: "Signed copy", sortValue: (r) => String(r.signedOnFile), cell: (r) => (r.signedOnFile ? <Badge tone="green">On file</Badge> : <Badge tone="red">Missing</Badge>) },
    { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status === "PENDING" ? "PENDING" : r.status === "ACTIVE" ? "ACTIVE" : "INACTIVE"} /> },
    { key: "partner", header: "May show as partner", sortValue: (r) => String(partnerAllowed(r)), cell: (r) => (partnerAllowed(r) ? <Badge tone="green">Yes</Badge> : <Badge tone="gray">No</Badge>) },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Sample agreements <DemoBadge /></p>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" aria-hidden /> Add agreement</Button>
      </div>
      <Alert variant="info" className="mb-5" title="The partner label rule">A college is shown as a partner on the public site only when its agreement is active and a signed copy is on file.</Alert>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Partnership agreements (demo)" pageSize={8} />
      <Modal open={open} onClose={close} title="Add agreement" description="Demo only. Nothing is stored or uploaded." footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button type="submit" form="agreement-form">Add (demo)</Button></>}>
        <form id="agreement-form" onSubmit={submit} noValidate className="grid gap-4">
          <Field id="ag-college" label="College" error={errors.college}>
            <SelectInput id="ag-college" value={v.college} onChange={(e) => setV({ ...v, college: e.target.value })} error={errors.college}><option value="">Choose</option>{demoColleges.map((c) => <option key={c.slug}>{c.name}</option>)}</SelectInput>
          </Field>
          <Field id="ag-ref" label="Agreement reference" error={errors.reference}><TextInput id="ag-ref" value={v.reference} onChange={(e) => setV({ ...v, reference: e.target.value })} error={errors.reference} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="ag-type" label="Commission type"><SelectInput id="ag-type" value={v.type} onChange={(e) => setV({ ...v, type: e.target.value as "Percentage" | "Fixed" })}><option>Percentage</option><option>Fixed</option></SelectInput></Field>
            <Field id="ag-value" label={v.type === "Percentage" ? "Percentage (%)" : "Amount (₹)"} error={errors.value}><TextInput id="ag-value" inputMode="decimal" value={v.value} onChange={(e) => setV({ ...v, value: e.target.value })} error={errors.value} /></Field>
            <Field id="ag-start" label="Start date" error={errors.start}><TextInput id="ag-start" type="date" value={v.start} onChange={(e) => setV({ ...v, start: e.target.value })} error={errors.start} /></Field>
            <Field id="ag-end" label="End date" error={errors.end}><TextInput id="ag-end" type="date" value={v.end} onChange={(e) => setV({ ...v, end: e.target.value })} error={errors.end} /></Field>
          </div>
          <Checkbox id="ag-signed" checked={v.signed} onChange={(e) => setV({ ...v, signed: e.target.checked })} label="A signed copy of the written agreement is on file" />
        </form>
      </Modal>
    </div>
  );
}
