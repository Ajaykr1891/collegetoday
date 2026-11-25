"use client";

import { useState } from "react";
import { Banknote, Hourglass, Wallet } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { StatCard } from "@/components/ui/StatCard";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { commissions as seed, type Commission } from "@/data/demo/admin";
import { formatDate, formatInr } from "@/lib/format";

const isMoney = (c: Commission) => c.status === "RECEIVED" || c.status === "PARTIALLY_RECEIVED";

export function CommissionsAdmin() {
  const [rows, setRows] = useState<Commission[]>(seed);
  const [target, setTarget] = useState<Commission | null>(null);
  const [v, setV] = useState({ amount: "", date: "", reference: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");

  const expected = rows.reduce((s, r) => s + r.expected, 0);
  const received = rows.reduce((s, r) => s + r.received, 0);
  const close = () => { setTarget(null); setV({ amount: "", date: "", reference: "" }); setErrors({}); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!target) return;
    const outstanding = target.expected - target.received;
    const amount = Number(v.amount);
    const n: Record<string, string> = {};
    if (!v.amount.trim() || !Number.isFinite(amount) || amount <= 0) n.amount = "Enter the amount actually received.";
    else if (amount > outstanding) n.amount = `This is more than the ${formatInr(outstanding)} still due.`;
    if (!v.date) n.date = "Enter the date the money arrived.";
    if (v.reference.trim().length < 4) n.reference = "Enter the bank or payment reference.";
    setErrors(n);
    if (Object.keys(n).length) return;
    setRows((all) => all.map((r) => {
      if (r.id !== target.id) return r;
      const got = r.received + amount;
      return { ...r, received: got, status: got >= r.expected ? "RECEIVED" : "PARTIALLY_RECEIVED" };
    }));
    setNote(`Payment ${v.reference.trim()} of ${formatInr(amount)} recorded for ${target.id}, for this visit only (Demo).`);
    close();
  }

  const columns: Column<Commission>[] = [
    { key: "college", header: "College", sortValue: (r) => r.college, cell: (r) => <span className="font-bold text-navy-900">{r.college}</span> },
    { key: "course", header: "Course", sortValue: (r) => r.course, cell: (r) => r.course },
    { key: "type", header: "Type", cell: (r) => r.type },
    { key: "agreed", header: "Agreed", cell: (r) => (r.type === "Percentage" ? `${r.agreed}%` : formatInr(r.agreed)) },
    { key: "ref", header: "Admission ref", cell: (r) => r.admissionRef },
    { key: "due", header: "Payment due", sortValue: (r) => r.dueDate, cell: (r) => <span>{formatInr(Math.max(0, r.expected - r.received))}<span className="block text-xs text-navy-500">by {formatDate(r.dueDate)}</span></span> },
    { key: "received", header: "Received (Demo)", sortValue: (r) => r.received, cell: (r) => formatInr(r.received) },
    { key: "status", header: "Payment status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status} demo={isMoney(r)} /> },
    {
      key: "actions", header: "", className: "text-right",
      cell: (r) => {
        const open = r.expected - r.received > 0 && r.status !== "NOT_ELIGIBLE" && r.status !== "WRITTEN_OFF";
        return open ? <DropdownMenu label={`Actions for ${r.id}`} items={[{ label: "Record payment", onSelect: () => setTarget(r) }]} /> : null;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Expected commission" value={formatInr(expected)} icon={Wallet} hint="From written agreements" demo />
        <StatCard label="Received (Demo)" value={formatInr(received)} icon={Banknote} hint="Only recorded payments" demo />
        <StatCard label="Still to receive" value={formatInr(expected - received)} icon={Hourglass} demo />
      </div>
      <Alert variant="info" title="How commission is tracked">An admission does not mean money has arrived. A commission becomes Received only when a payment is recorded with an amount, date and reference.</Alert>
      <p className="flex items-center gap-2 text-sm text-navy-600">Sample commissions <DemoBadge /></p>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Commissions (demo)" pageSize={8} />
      {note && <Alert variant="demo" title="Demo only">{note}</Alert>}

      <Modal
        open={target !== null}
        onClose={close}
        title="Record a payment"
        description={target ? `${target.id} · ${target.college} · ${formatInr(target.expected - target.received)} still due` : undefined}
        footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button type="submit" form="payment-form">Record (demo)</Button></>}
      >
        <form id="payment-form" onSubmit={submit} noValidate className="grid gap-4">
          <Field id="pay-amount" label="Amount received (₹)" error={errors.amount}><TextInput id="pay-amount" inputMode="numeric" value={v.amount} onChange={(e) => setV({ ...v, amount: e.target.value })} error={errors.amount} /></Field>
          <Field id="pay-date" label="Date received" error={errors.date}><TextInput id="pay-date" type="date" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} error={errors.date} /></Field>
          <Field id="pay-ref" label="Bank / payment reference" error={errors.reference}><TextInput id="pay-ref" value={v.reference} onChange={(e) => setV({ ...v, reference: e.target.value })} error={errors.reference} /></Field>
        </form>
      </Modal>
    </div>
  );
}
