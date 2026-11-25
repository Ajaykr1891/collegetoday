"use client";

import { useState } from "react";
import { Banknote, Hourglass, Receipt } from "lucide-react";
import Link from "next/link";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu, type MenuItem } from "@/components/ui/DropdownMenu";
import { StatCard } from "@/components/ui/StatCard";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { PaymentBadge } from "./adShared";
import { ads as seed, getAdvertiser, type Ad } from "@/data/demo/ads";
import { formatInr } from "@/lib/format";

/** Payment tracking. Nothing becomes Confirmed without an amount, a date and a reference. */
export function AdPayments() {
  const [rows, setRows] = useState<Ad[]>(seed.filter((a) => a.approvalStatus !== "DRAFT" && a.price > 0));
  const [target, setTarget] = useState<Ad | null>(null);
  const [v, setV] = useState({ amount: "", date: "", reference: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");

  const total = (s: Ad["paymentStatus"][]) => rows.filter((a) => s.includes(a.paymentStatus)).reduce((x, a) => x + a.price, 0);
  const close = () => { setTarget(null); setV({ amount: "", date: "", reference: "" }); setErrors({}); };
  const patch = (id: string, p: Partial<Ad>) => setRows((r) => r.map((a) => (a.id === id ? { ...a, ...p } : a)));

  function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (!target) return;
    const n: Record<string, string> = {};
    const amount = Number(v.amount);
    if (!v.amount.trim() || !Number.isFinite(amount) || amount <= 0) n.amount = "Enter the amount actually received.";
    else if (amount < target.price) n.amount = `The campaign price is ${formatInr(target.price)}. Record the full amount, or leave it as pending.`;
    if (!v.date) n.date = "Enter the date the money arrived.";
    if (v.reference.trim().length < 4) n.reference = "Enter the bank or payment reference.";
    setErrors(n);
    if (Object.keys(n).length) return;
    patch(target.id, { paymentStatus: "PAYMENT_CONFIRMED", paymentReference: v.reference.trim() });
    setNote(`Payment ${v.reference.trim()} recorded for ${target.id} (Demo), for this visit only.`);
    close();
  }

  const columns: Column<Ad>[] = [
    { key: "ad", header: "Campaign", sortValue: (r) => r.name, cell: (r) => <span><Link href={`/admin/advertisements/${r.id}`} className="font-bold text-navy-900 hover:underline">{r.name}</Link><span className="block text-xs text-navy-500">{r.id}</span></span> },
    { key: "adv", header: "Advertiser", sortValue: (r) => getAdvertiser(r.advertiserId)?.name ?? "", cell: (r) => getAdvertiser(r.advertiserId)?.name },
    { key: "price", header: "Price (placeholder)", sortValue: (r) => r.price, cell: (r) => formatInr(r.price) },
    { key: "status", header: "Payment", sortValue: (r) => r.paymentStatus, cell: (r) => <PaymentBadge ad={r} /> },
    { key: "ref", header: "Reference", cell: (r) => r.paymentReference ?? <span className="text-navy-500">None</span> },
    {
      key: "actions", header: "", className: "text-right",
      cell: (r) => {
        const items: MenuItem[] = [];
        if (r.paymentStatus === "UNPAID") items.push({ label: "Mark as invoiced", onSelect: () => { patch(r.id, { paymentStatus: "INVOICED" }); setNote(`${r.id} marked invoiced.`); } });
        if (r.paymentStatus === "INVOICED") items.push({ label: "Mark as pending confirmation", onSelect: () => { patch(r.id, { paymentStatus: "PAYMENT_PENDING" }); setNote(`${r.id} marked pending confirmation.`); } });
        if (r.paymentStatus !== "PAYMENT_CONFIRMED") items.push({ label: "Record confirmed payment", onSelect: () => setTarget(r) });
        return items.length ? <DropdownMenu label={`Actions for ${r.id}`} items={items} /> : null;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Invoiced" value={formatInr(total(["INVOICED"]))} icon={Receipt} demo />
        <StatCard label="Awaiting confirmation" value={formatInr(total(["PAYMENT_PENDING"]))} icon={Hourglass} demo />
        <StatCard label="Confirmed (Demo)" value={formatInr(total(["PAYMENT_CONFIRMED"]))} icon={Banknote} hint="Only with a recorded reference" demo />
      </div>
      <Alert variant="info" title="Payment is never assumed">A campaign is Confirmed only after the money has arrived and you record the amount, date and reference. Invoiced or pending never counts as paid.</Alert>
      <p className="flex items-center gap-2 text-sm text-navy-600">Sample payments <DemoBadge /></p>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Advertisement payments (demo)" pageSize={8} />
      {note && <Alert variant="demo" title="Demo only">{note}</Alert>}

      <Modal open={target !== null} onClose={close} title="Record confirmed payment" description={target ? `${target.name} · ${formatInr(target.price)}` : undefined} footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button type="submit" form="adpay-form">Record (demo)</Button></>}>
        <form id="adpay-form" onSubmit={confirm} noValidate className="grid gap-4">
          <Field id="ap-amount" label="Amount received (₹)" error={errors.amount}><TextInput id="ap-amount" inputMode="numeric" value={v.amount} onChange={(e) => setV({ ...v, amount: e.target.value })} error={errors.amount} /></Field>
          <Field id="ap-date" label="Date received" error={errors.date}><TextInput id="ap-date" type="date" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} error={errors.date} /></Field>
          <Field id="ap-ref" label="Bank / payment reference" error={errors.reference}><TextInput id="ap-ref" value={v.reference} onChange={(e) => setV({ ...v, reference: e.target.value })} error={errors.reference} /></Field>
        </form>
      </Modal>
    </div>
  );
}
