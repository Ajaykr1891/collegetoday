"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { DemoBadge } from "@/components/ui/Demo";
import { counsellors as seed } from "@/data/demo/admin";
import { demoLeads } from "@/data/demo/leads";
import { isValidEmail } from "@/lib/validation";

type Row = (typeof seed)[number];

export function CounsellorManager() {
  const [rows, setRows] = useState<Row[]>(seed);
  const [open, setOpen] = useState(false);
  const [v, setV] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const close = () => { setOpen(false); setV({ name: "", email: "" }); setErrors({}); };

  function add(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (v.name.trim().length < 3) next.name = "Enter a name (at least 3 characters).";
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    else if (rows.some((r) => r.email.toLowerCase() === v.email.trim().toLowerCase())) next.email = "A counsellor with this email already exists.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setRows((r) => [...r, { id: `c${Date.now()}`, name: v.name.trim(), email: v.email.trim(), active: true }]);
    close();
  }

  const columns: Column<Row>[] = [
    { key: "name", header: "Counsellor", sortValue: (r) => r.name, cell: (r) => <span className="font-bold text-navy-900">{r.name}</span> },
    { key: "email", header: "Email", cell: (r) => r.email },
    { key: "leads", header: "Assigned leads", sortValue: (r) => demoLeads.filter((l) => l.counsellor === r.name).length, cell: (r) => demoLeads.filter((l) => l.counsellor === r.name).length },
    { key: "status", header: "Status", sortValue: (r) => String(r.active), cell: (r) => <StatusBadge status={r.active ? "ACTIVE" : "INACTIVE"} /> },
    {
      key: "toggle", header: "Available", className: "text-right",
      cell: (r) => <div className="-my-4 flex justify-end"><Toggle label={`${r.name} is available`} checked={r.active} onChange={(val) => setRows((all) => all.map((x) => (x.id === r.id ? { ...x, active: val } : x)))} /></div>,
    },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Sample team <DemoBadge /> Inactive counsellors cannot be assigned new leads.</p>
        <Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" aria-hidden /> Add counsellor</Button>
      </div>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Counsellors (demo)" pageSize={8} />
      <Modal open={open} onClose={close} title="Add a counsellor" description="This demo does not create an account or send an invitation." footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button type="submit" form="add-counsellor-form">Add (demo)</Button></>}>
        <form id="add-counsellor-form" onSubmit={add} noValidate className="grid gap-4">
          <Field id="cn-name" label="Full name" error={errors.name}><TextInput id="cn-name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errors.name} /></Field>
          <Field id="cn-email" label="Work email" error={errors.email}><TextInput id="cn-email" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} /></Field>
        </form>
      </Modal>
    </div>
  );
}
