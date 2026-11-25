"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Controls";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { siteConfig } from "@/data/site";
import { isValidEmail } from "@/lib/validation";

export function SettingsForm() {
  const [v, setV] = useState({
    name: siteConfig.name, email: siteConfig.email, phone: siteConfig.phones[0].display, address: siteConfig.address, hours: siteConfig.hours,
    seoDescription: siteConfig.description, followUpDays: "2", autoAssign: false, consentVersion: "v1-draft",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const change = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setV({ ...v, [k]: e.target.value }); setChecked(false); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (v.name.trim().length < 3) n.name = "Enter the business name.";
    if (!isValidEmail(v.email)) n.email = "Enter a valid email address.";
    if (v.phone.replace(/\D/g, "").length < 10) n.phone = "Enter a phone number with at least 10 digits.";
    if (!v.address.trim()) n.address = "Enter the office address.";
    if (v.seoDescription.length > 160) n.seoDescription = `Keep it to 160 characters (it is ${v.seoDescription.length}).`;
    if (!v.consentVersion.trim()) n.consentVersion = "Enter a consent wording version.";
    setErrors(n);
    setChecked(Object.keys(n).length === 0);
  }

  const text = (k: "name" | "email" | "phone" | "address" | "hours" | "consentVersion", label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={`st-${k}`} label={label} error={errors[k]}><TextInput id={`st-${k}`} value={v[k]} onChange={change(k)} error={errors[k]} {...props} /></Field>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <Card>
        <h2 className="font-display text-xl text-navy-900">Business details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {text("name", "Business name")}
          {text("email", "Public email", { type: "email" })}
          {text("phone", "Main phone")}
          {text("hours", "Office hours")}
          <div className="sm:col-span-2">{text("address", "Office address")}</div>
        </div>
      </Card>
      <Card>
        <h2 className="font-display text-xl text-navy-900">Search engine defaults</h2>
        <div className="mt-5">
          <Field id="st-seoDescription" label="Default page description" error={errors.seoDescription} hint="Up to 160 characters">
            <TextArea id="st-seoDescription" rows={3} value={v.seoDescription} onChange={change("seoDescription")} error={errors.seoDescription} />
          </Field>
        </div>
      </Card>
      <Card>
        <h2 className="font-display text-xl text-navy-900">Lead rules</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field id="st-follow" label="Default follow-up after first contact">
            <SelectInput id="st-follow" value={v.followUpDays} onChange={change("followUpDays")}><option value="1">1 day</option><option value="2">2 days</option><option value="3">3 days</option><option value="7">7 days</option></SelectInput>
          </Field>
          {text("consentVersion", "Consent wording version")}
        </div>
        <div className="mt-2 divide-y divide-navy-100">
          <Toggle checked={v.autoAssign} onChange={(val) => { setV({ ...v, autoAssign: val }); setChecked(false); }} label="Assign new leads automatically" description="Rotates between available counsellors." />
          <Toggle checked onChange={() => undefined} label="Require consent before any contact" description="Always on. Contacting a student needs recorded consent." />
        </div>
      </Card>
      <div className="flex flex-wrap items-center gap-3"><Button type="submit">Apply settings (demo)</Button></div>
      {checked && <Alert variant="demo" title="Nothing was saved">The settings are valid, but this demo does not store them.</Alert>}
    </form>
  );
}
