"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { isValidEmail, isValidPhone } from "@/lib/validation";

export function ProfileSettings() {
  const [p, setP] = useState({ name: "Demo Admin", email: "demo.admin@example.com", phone: "9876500001" });
  const [pe, setPe] = useState<Record<string, string>>({});
  const [pOk, setPOk] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [we, setWe] = useState<Record<string, string>>({});
  const [wOk, setWOk] = useState(false);
  const [twoStep, setTwoStep] = useState(false);

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (p.name.trim().length < 3) n.name = "Enter your name.";
    if (!isValidEmail(p.email)) n.email = "Enter a valid email address.";
    if (!isValidPhone(p.phone)) n.phone = "Enter a valid 10-digit mobile number.";
    setPe(n); setPOk(Object.keys(n).length === 0);
  }
  function savePw(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (!pw.current) n.current = "Enter your current password.";
    if (pw.next.length < 10) n.next = "Staff passwords need at least 10 characters.";
    if (pw.confirm !== pw.next) n.confirm = "The two passwords do not match.";
    setWe(n); setWOk(Object.keys(n).length === 0);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <h2 className="font-display text-xl text-navy-900">Your profile</h2>
        <form onSubmit={saveProfile} noValidate className="mt-5 grid gap-5">
          <Field id="ap-name" label="Full name" error={pe.name}><TextInput id="ap-name" value={p.name} onChange={(e) => { setP({ ...p, name: e.target.value }); setPOk(false); }} error={pe.name} /></Field>
          <Field id="ap-email" label="Email" error={pe.email}><TextInput id="ap-email" type="email" value={p.email} onChange={(e) => { setP({ ...p, email: e.target.value }); setPOk(false); }} error={pe.email} /></Field>
          <Field id="ap-phone" label="Mobile" error={pe.phone}><TextInput id="ap-phone" type="tel" value={p.phone} onChange={(e) => { setP({ ...p, phone: e.target.value }); setPOk(false); }} error={pe.phone} /></Field>
          <div><Button type="submit">Update (demo)</Button></div>
          {pOk && <Alert variant="demo" title="Nothing was saved">Your profile was not changed anywhere.</Alert>}
        </form>
      </Card>

      <div className="space-y-6">
        <Card>
          <h2 className="font-display text-xl text-navy-900">Change password</h2>
          <form onSubmit={savePw} noValidate className="mt-5 grid gap-5">
            <Field id="ap-cur" label="Current password" error={we.current}><PasswordInput id="ap-cur" autoComplete="current-password" value={pw.current} onChange={(e) => { setPw({ ...pw, current: e.target.value }); setWOk(false); }} error={we.current} /></Field>
            <Field id="ap-new" label="New password" error={we.next} hint="At least 10 characters"><PasswordInput id="ap-new" autoComplete="new-password" value={pw.next} onChange={(e) => { setPw({ ...pw, next: e.target.value }); setWOk(false); }} error={we.next} /></Field>
            <Field id="ap-conf" label="Confirm new password" error={we.confirm}><PasswordInput id="ap-conf" autoComplete="new-password" value={pw.confirm} onChange={(e) => { setPw({ ...pw, confirm: e.target.value }); setWOk(false); }} error={we.confirm} /></Field>
            <div><Button type="submit">Check password (demo)</Button></div>
            {wOk && <Alert variant="demo" title="Nothing was changed">No account exists yet, so no password was changed. Please do not type real passwords here.</Alert>}
          </form>
        </Card>
        <Card>
          <h2 className="font-display text-xl text-navy-900">Extra sign-in protection</h2>
          <div className="mt-2 divide-y divide-navy-100"><Toggle checked={twoStep} onChange={setTwoStep} label="Two-step verification" description="Recommended for admin accounts once sign-in is built." /></div>
          {twoStep && <Alert variant="demo" className="mt-3">Preview only. No verification is set up.</Alert>}
        </Card>
      </div>
    </div>
  );
}
