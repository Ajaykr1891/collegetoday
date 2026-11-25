"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { DemoBadge } from "@/components/ui/Demo";
import { adPackages, placements } from "@/data/demo/ads";
import { formatInr } from "@/lib/format";

/** Editable package prices. Every price here is a placeholder: the owner decides real pricing. */
export function PackagesAdmin() {
  const initial = Object.fromEntries(adPackages.map((p) => [p.id, { price: String(p.price), days: String(p.days) }]));
  const [v, setV] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [applied, setApplied] = useState(false);

  const set = (id: string, k: "price" | "days", value: string) => { setV((s) => ({ ...s, [id]: { ...s[id], [k]: value } })); setApplied(false); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    for (const p of adPackages) {
      const price = Number(v[p.id].price);
      const days = Number(v[p.id].days);
      if (v[p.id].price.trim() === "" || !Number.isFinite(price) || price < 0 || !Number.isInteger(price)) n[`${p.id}-price`] = "Enter a whole number of rupees (0 or more).";
      if (!Number.isInteger(days) || days < 1 || days > 365) n[`${p.id}-days`] = "Enter days between 1 and 365.";
    }
    setErrors(n);
    setApplied(Object.keys(n).length === 0);
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <Alert variant="demo" title="Placeholder prices">These prices are examples so the screen has something to show. Edit them freely; changes last only until you refresh.</Alert>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {adPackages.map((p) => (
          <Card key={p.id} className="flex flex-col">
            <div className="flex items-center justify-between"><h2 className="font-display text-xl text-navy-900">{p.name}</h2><DemoBadge /></div>
            <p className="mt-1 text-sm text-navy-600">{p.description}</p>
            <p className="font-display mt-4 text-3xl text-navy-900">{formatInr(Number(v[p.id].price) || 0)}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{p.placementIds.map((id) => <Badge key={id} tone="blue">{id}</Badge>)}</div>
            <ul className="mt-2 text-xs text-navy-500">{p.placementIds.map((id) => <li key={id}>{id}: {placements.find((x) => x.id === id)?.name}</li>)}</ul>
            <div className="mt-5 grid gap-4">
              <Field id={`pk-${p.id}-price`} label="Price (₹)" error={errors[`${p.id}-price`]}><TextInput id={`pk-${p.id}-price`} inputMode="numeric" value={v[p.id].price} onChange={(e) => set(p.id, "price", e.target.value)} error={errors[`${p.id}-price`]} /></Field>
              <Field id={`pk-${p.id}-days`} label="Runs for (days)" error={errors[`${p.id}-days`]}><TextInput id={`pk-${p.id}-days`} inputMode="numeric" value={v[p.id].days} onChange={(e) => set(p.id, "days", e.target.value)} error={errors[`${p.id}-days`]} /></Field>
            </div>
          </Card>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Apply prices (demo)</Button>
        <Button variant="ghost" onClick={() => { setV(initial); setErrors({}); setApplied(false); }}>Reset to placeholders</Button>
      </div>
      {applied && <Alert variant="demo" title="Nothing was saved">The prices are valid, but this demo does not store them.</Alert>}
    </form>
  );
}
