"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { ToolPanels } from "@/components/templates/ToolPage";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatInr } from "@/lib/format";

type Values = { tuition: string; years: string; hostel: string; other: string; oneTime: string; support: string };
const empty: Values = { tuition: "", years: "", hostel: "", other: "", oneTime: "", support: "" };

const num = (v: string) => (v.trim() === "" ? 0 : Number(v));
const bad = (v: string) => v.trim() !== "" && (!Number.isFinite(Number(v)) || Number(v) < 0);

/**
 * Adds up what you type in. Every number comes from the student (taken from the
 * college's own fee notice); this tool never supplies fees of its own.
 */
export function FeesCalculator() {
  const [v, setV] = useState<Values>(empty);
  const [shown, setShown] = useState<Values | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    (Object.keys(v) as Array<keyof Values>).forEach((k) => {
      if (bad(v[k])) next[k] = "Enter a number, 0 or more.";
    });
    if (!v.tuition.trim()) next.tuition = "Enter the yearly tuition fee.";
    const years = num(v.years);
    if (!v.years.trim() || !Number.isInteger(years) || years < 1 || years > 8) next.years = "Enter whole years between 1 and 8.";
    setErrors(next);
    setShown(Object.keys(next).length ? null : v);
  }

  const money = (label: string, id: keyof Values, hint?: string) => (
    <Field id={`fees-${id}`} label={label} error={errors[id]} hint={hint}>
      <TextInput id={`fees-${id}`} inputMode="numeric" placeholder="0" value={v[id]} onChange={set(id)} error={errors[id]} />
    </Field>
  );

  const r = shown && (() => {
    const y = num(shown.years);
    const yearly = num(shown.tuition) + num(shown.hostel) + num(shown.other);
    const gross = yearly * y + num(shown.oneTime);
    const support = num(shown.support) * y;
    return { y, yearly, gross, support, net: Math.max(0, gross - support), supportCapped: support > gross };
  })();

  return (
    <ToolPanels
      form={
        <form onSubmit={submit} noValidate className="grid gap-5">
          <h2 className="font-display text-2xl text-navy-900">Enter the costs (in rupees)</h2>
          <p className="-mt-2 text-sm text-navy-600">Use the numbers from the college&apos;s official fee notice.</p>
          {money("Tuition fee per year", "tuition")}
          <Field id="fees-years" label="Course duration (years)" error={errors.years}>
            <TextInput id="fees-years" inputMode="numeric" placeholder="e.g. 4" value={v.years} onChange={set("years")} error={errors.years} />
          </Field>
          {money("Hostel and food per year", "hostel", "Leave blank if not needed")}
          {money("Books, travel and other costs per year", "other")}
          {money("One-time fees (admission, caution deposit)", "oneTime")}
          {money("Scholarship or fee support per year", "support", "Only count support you have actually been awarded")}
          <div className="flex gap-3">
            <Button type="submit">Calculate</Button>
            <Button variant="ghost" onClick={() => { setV(empty); setShown(null); setErrors({}); }}>Reset</Button>
          </div>
        </form>
      }
      result={
        r ? (
          <div>
            <h2 className="font-display text-2xl text-navy-900">Estimated total</h2>
            <p className="font-display mt-3 text-4xl text-navy-900">{formatInr(r.net)}</p>
            <p className="mt-1 text-sm text-navy-600">for {r.y} year{r.y === 1 ? "" : "s"}, based only on the numbers you entered</p>
            <dl className="mt-6 divide-y divide-navy-100 text-sm">
              {[
                ["Yearly cost (tuition + hostel + other)", formatInr(r.yearly)],
                [`Cost over ${r.y} year${r.y === 1 ? "" : "s"}`, formatInr(r.yearly * r.y)],
                ["One-time fees", formatInr(num(shown.oneTime))],
                ["Fee support over the course", `- ${formatInr(r.support)}`],
              ].map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4 py-3"><dt className="text-navy-600">{k}</dt><dd className="font-bold text-navy-900">{val}</dd></div>
              ))}
            </dl>
            {r.supportCapped && <p className="mt-3 text-xs text-navy-600">Fee support is larger than total costs, so the total is shown as zero.</p>}
            <p className="mt-4 text-xs text-navy-500">Fees often change each year. Ask the college for the complete fee schedule and refund policy.</p>
          </div>
        ) : (
          <EmptyState icon={Calculator} title="Your estimate will appear here" description="Fill in the costs and press Calculate." />
        )
      }
    />
  );
}
