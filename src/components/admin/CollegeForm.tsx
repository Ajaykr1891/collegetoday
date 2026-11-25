"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { collegeStates } from "@/data/colleges";
import type { College } from "@/types";

const types = ["Government", "Private", "Deemed", "Central", "Other"];
type Errors = Record<string, string>;
const isHttps = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.trim());

/** Add or edit a college. Verification and agreement need real evidence fields before they can be switched on. */
export function CollegeForm({ college }: { college?: College }) {
  const [v, setV] = useState({
    name: college?.name ?? "", city: college?.city ?? "", state: college?.state ?? "", type: college?.type ?? "",
    website: college?.website ?? "", source: college?.source ?? "", courses: college?.courses.join(", ") ?? "",
    verified: false, verifiedBy: "", verifiedOn: "", verifiedSource: "",
    agreement: false, agrRef: "", agrStart: "", agrEnd: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => { setV({ ...v, [k]: e.target.value }); setChecked(false); };
  const flip = (k: "verified" | "agreement") => (val: boolean) => { setV({ ...v, [k]: val }); setChecked(false); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Errors = {};
    if (v.name.trim().length < 3) n.name = "Enter the college name.";
    if (!v.city.trim()) n.city = "Enter the city.";
    if (!v.state) n.state = "Select the state.";
    if (!v.type) n.type = "Select the type.";
    if (v.website.trim() && !isHttps(v.website)) n.website = "Use a full https:// address, or leave it blank.";
    if (!v.source.trim()) n.source = "Say where this information came from.";
    if (v.verified) {
      if (!v.verifiedBy.trim()) n.verifiedBy = "Who checked it?";
      if (!v.verifiedOn) n.verifiedOn = "When was it checked?";
      if (!isHttps(v.verifiedSource)) n.verifiedSource = "Add the official page you checked (https://).";
    }
    if (v.agreement) {
      if (!v.agrRef.trim()) n.agrRef = "Enter the agreement reference.";
      if (!v.agrStart) n.agrStart = "Enter the start date.";
      if (!v.agrEnd) n.agrEnd = "Enter the end date.";
      else if (v.agrStart && v.agrEnd <= v.agrStart) n.agrEnd = "End date must be after the start date.";
    }
    setErrors(n);
    setChecked(Object.keys(n).length === 0);
  }

  const t = (k: keyof typeof v, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <Field id={`cf-${k}`} label={label} error={errors[k]} hint={hint}>
      <TextInput id={`cf-${k}`} value={String(v[k])} onChange={set(k)} error={errors[k]} {...props} />
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {college?.sample && <Alert variant="demo" title="Sample college">This is a fictional college used for demonstration.</Alert>}
      <Card>
        <h2 className="font-display text-xl text-navy-900">Basic details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">{t("name", "College name")}</div>
          {t("city", "City")}
          <Field id="cf-state" label="State" error={errors.state}>
            <SelectInput id="cf-state" value={v.state} onChange={set("state")} error={errors.state}><option value="">Select</option>{collegeStates.map((s) => <option key={s}>{s}</option>)}</SelectInput>
          </Field>
          <Field id="cf-type" label="Type" error={errors.type}>
            <SelectInput id="cf-type" value={v.type} onChange={set("type")} error={errors.type}><option value="">Select</option>{types.map((x) => <option key={x}>{x}</option>)}</SelectInput>
          </Field>
          {t("website", "Official website", { placeholder: "https://" })}
          {t("courses", "Courses (comma separated)", {}, "Only courses the college really offers")}
          {t("source", "Where did this information come from?", {}, "For example the UGC list, or the college's own notice")}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Verification</h2>
        <p className="mt-1 text-sm text-navy-600">Public pages should show only checked facts. Switch this on only after a person has checked the details.</p>
        <div className="mt-2 divide-y divide-navy-100"><Toggle checked={v.verified} onChange={flip("verified")} label="Details verified" /></div>
        {v.verified && (
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {t("verifiedBy", "Verified by")}
            {t("verifiedOn", "Verified on", { type: "date" })}
            <div className="sm:col-span-2">{t("verifiedSource", "Official page checked", { placeholder: "https://" })}</div>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Partnership agreement</h2>
        <p className="mt-1 text-sm text-navy-600">A college may be shown as a partner only with an active, signed written agreement on file.</p>
        <div className="mt-2 divide-y divide-navy-100"><Toggle checked={v.agreement} onChange={flip("agreement")} label="Signed written agreement on file" /></div>
        {v.agreement && (
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {t("agrRef", "Agreement reference")}
            {t("agrStart", "Start date", { type: "date" })}
            {t("agrEnd", "End date", { type: "date" })}
          </div>
        )}
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">{college ? "Save changes (demo)" : "Add college (demo)"}</Button>
        <Button href="/admin/colleges" variant="ghost">Back to colleges</Button>
      </div>
      {checked && <Alert variant="demo" title="Nothing was saved">The details are valid, but this demo does not store colleges.</Alert>}
    </form>
  );
}
