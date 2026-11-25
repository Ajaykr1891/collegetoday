"use client";

import { useState } from "react";
import { useStudentDemo } from "./StudentDemoProvider";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { collegeStates } from "@/data/colleges";
import { isValidEmail, isValidPhone } from "@/lib/validation";
import type { DemoProfile } from "@/data/demo/student";

export function ProfileForm() {
  const { profile, setProfile, completeness } = useStudentDemo();
  const [draft, setDraft] = useState<DemoProfile>(profile);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoProfile, string>>>({});
  const [applied, setApplied] = useState(false);

  const set = (k: keyof DemoProfile) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDraft({ ...draft, [k]: e.target.value });
    setApplied(false);
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (draft.fullName.trim().length < 3) next.fullName = "Enter your full name (at least 3 characters).";
    if (!isValidEmail(draft.email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(draft.phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!draft.city.trim()) next.city = "Enter your city.";
    if (!draft.state) next.state = "Select your state.";
    if (draft.guardianPhone.trim() && !isValidPhone(draft.guardianPhone)) next.guardianPhone = "Enter a valid 10-digit mobile number or leave it blank.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setProfile(draft);
      setApplied(true);
    }
  }

  const f = (k: keyof DemoProfile, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={`pf-${k}`} label={label} error={errors[k]}>
      <TextInput id={`pf-${k}`} value={draft[k]} onChange={set(k)} error={errors[k]} {...props} />
    </Field>
  );

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
      <Card>
        <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">{f("fullName", "Full name", { autoComplete: "name" })}</div>
          {f("email", "Email", { type: "email", autoComplete: "email" })}
          {f("phone", "Mobile number", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
          {f("city", "City", { autoComplete: "address-level2" })}
          <Field id="pf-state" label="State" error={errors.state}>
            <SelectInput id="pf-state" value={draft.state} onChange={set("state")} error={errors.state}>
              <option value="">Select a state</option>
              {collegeStates.map((s) => <option key={s}>{s}</option>)}
            </SelectInput>
          </Field>
          {f("guardianName", "Parent or guardian name")}
          {f("guardianPhone", "Parent or guardian mobile", { type: "tel", inputMode: "tel" })}
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <Button type="submit">Update for this visit</Button>
            <Button variant="ghost" onClick={() => { setDraft(profile); setErrors({}); setApplied(false); }}>Reset</Button>
          </div>
          {applied && (
            <div className="sm:col-span-2">
              <Alert variant="demo" title="Updated in this demo only">These changes are kept only until you refresh the page. Nothing was saved to an account.</Alert>
            </div>
          )}
        </form>
      </Card>

      <div className="space-y-6">
        <Card>
          <div className="flex flex-col items-center text-center">
            <span className="font-display flex h-24 w-24 items-center justify-center rounded-full bg-navy-900 text-3xl text-white" aria-hidden>
              {draft.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "?"}
            </span>
            <Button variant="ghost" size="md" className="mt-4" disabled>Upload photo (coming later)</Button>
          </div>
          <div className="mt-6"><ProgressBar value={completeness} label="Profile completeness" /></div>
        </Card>
        <Alert variant="info" title="Why we ask">A complete profile helps counsellors suggest colleges that fit you. Your details are used only as described in the Privacy Policy.</Alert>
      </div>
    </div>
  );
}
