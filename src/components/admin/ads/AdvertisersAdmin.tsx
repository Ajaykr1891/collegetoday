"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/Demo";
import { AdStatus, parseNow } from "./adShared";
import Link from "next/link";
import { ads, advertisers as seed, type Advertiser } from "@/data/demo/ads";
import { isValidEmail } from "@/lib/validation";
import { formatInr } from "@/lib/format";

export function AdvertisersAdmin({ nowIso }: { nowIso: string }) {
  const now = parseNow(nowIso);
  const [rows, setRows] = useState<Advertiser[]>(seed);
  const [add, setAdd] = useState(false);
  const [view, setView] = useState<Advertiser | null>(null);
  const [v, setV] = useState({ name: "", type: "College", contactName: "", email: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const close = () => { setAdd(false); setV({ name: "", type: "College", contactName: "", email: "" }); setErrors({}); };
  const campaigns = (a: Advertiser) => ads.filter((x) => x.advertiserId === a.id);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (v.name.trim().length < 3) n.name = "Enter the advertiser name.";
    if (v.contactName.trim().length < 3) n.contactName = "Enter a contact person.";
    if (!isValidEmail(v.email)) n.email = "Enter a valid email address.";
    setErrors(n);
    if (Object.keys(n).length) return;
    setRows((r) => [...r, { id: `adv${Date.now()}`, name: v.name.trim(), type: v.type as Advertiser["type"], contactName: v.contactName.trim(), email: v.email.trim(), status: "ACTIVE" }]);
    close();
  }

  const columns: Column<Advertiser>[] = [
    { key: "name", header: "Advertiser", sortValue: (r) => r.name, cell: (r) => <span className="font-bold text-navy-900">{r.name}</span> },
    { key: "type", header: "Type", cell: (r) => r.type },
    { key: "contact", header: "Contact", cell: (r) => <span>{r.contactName}<span className="block text-xs text-navy-500">{r.email}</span></span> },
    { key: "agr", header: "Agreement", cell: (r) => r.agreementRef ?? <span className="text-navy-500">None on file</span> },
    { key: "camp", header: "Campaigns", sortValue: (r) => campaigns(r).length, cell: (r) => campaigns(r).length },
    { key: "value", header: "Campaign value", sortValue: (r) => campaigns(r).reduce((s, a) => s + a.price, 0), cell: (r) => <span>{formatInr(campaigns(r).reduce((s, a) => s + a.price, 0))} <DemoBadge /></span> },
    { key: "status", header: "Account", cell: (r) => <StatusBadge status={r.status} /> },
    { key: "actions", header: "", className: "text-right", cell: (r) => <DropdownMenu label={`Actions for ${r.name}`} items={[{ label: "View campaigns", onSelect: () => setView(r) }]} /> },
  ];

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Sample advertiser accounts <DemoBadge /></p>
        <Button onClick={() => setAdd(true)}><Plus className="h-4 w-4" aria-hidden /> Add advertiser</Button>
      </div>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} caption="Advertisers (demo)" pageSize={8} />

      <Modal open={add} onClose={close} title="Add advertiser" description="Demo only. No account or invitation is created." footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button type="submit" form="advertiser-form">Add (demo)</Button></>}>
        <form id="advertiser-form" onSubmit={submit} noValidate className="grid gap-4">
          <Field id="av-name" label="Name" error={errors.name}><TextInput id="av-name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errors.name} /></Field>
          <Field id="av-type" label="Type"><SelectInput id="av-type" value={v.type} onChange={(e) => setV({ ...v, type: e.target.value })}><option>College</option><option>Other</option></SelectInput></Field>
          <Field id="av-contact" label="Contact person" error={errors.contactName}><TextInput id="av-contact" value={v.contactName} onChange={(e) => setV({ ...v, contactName: e.target.value })} error={errors.contactName} /></Field>
          <Field id="av-email" label="Email" error={errors.email}><TextInput id="av-email" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} /></Field>
        </form>
      </Modal>

      <Modal open={view !== null} onClose={() => setView(null)} title={view ? `${view.name}: campaigns` : ""} footer={<Button onClick={() => setView(null)}>Close</Button>}>
        {view && (campaigns(view).length ? (
          <ul className="space-y-2">
            {campaigns(view).map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-navy-50 px-3 py-2 text-sm">
                <Link href={`/admin/advertisements/${a.id}`} className="font-semibold text-navy-900 hover:underline">{a.name}</Link>
                <AdStatus ad={a} now={now} />
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-navy-600">No campaigns yet.</p>)}
      </Modal>
    </div>
  );
}
