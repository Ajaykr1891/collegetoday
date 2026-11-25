"use client";

import { useState } from "react";
import { Tabs } from "@/components/ui/Tabs";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { Modal } from "@/components/ui/Modal";

function SecurityPanel() {
  const [v, setV] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!v.current) next.current = "Enter your current password.";
    if (v.next.length < 8) next.next = "Use at least 8 characters.";
    else if (v.next === v.current) next.next = "Choose a password different from the current one.";
    if (v.confirm !== v.next) next.confirm = "The two passwords do not match.";
    setErrors(next);
    setChecked(Object.keys(next).length === 0);
  }

  return (
    <Card className="max-w-xl">
      <h2 className="font-display text-xl text-navy-900">Change password</h2>
      <form onSubmit={submit} noValidate className="mt-5 grid gap-5">
        <Field id="set-current" label="Current password" error={errors.current}><PasswordInput id="set-current" autoComplete="current-password" value={v.current} onChange={(e) => { setV({ ...v, current: e.target.value }); setChecked(false); }} error={errors.current} /></Field>
        <Field id="set-next" label="New password" error={errors.next} hint="At least 8 characters"><PasswordInput id="set-next" autoComplete="new-password" value={v.next} onChange={(e) => { setV({ ...v, next: e.target.value }); setChecked(false); }} error={errors.next} /></Field>
        <Field id="set-confirm" label="Confirm new password" error={errors.confirm}><PasswordInput id="set-confirm" autoComplete="new-password" value={v.confirm} onChange={(e) => { setV({ ...v, confirm: e.target.value }); setChecked(false); }} error={errors.confirm} /></Field>
        <div><Button type="submit">Check password</Button></div>
        {checked && <Alert variant="demo" title="Nothing was changed">The new password looks valid, but no account exists yet, so no password was changed.</Alert>}
      </form>
      <p className="mt-4 text-xs text-navy-500">Please do not type real passwords into this demo.</p>
    </Card>
  );
}

function NotificationPanel() {
  const [s, setS] = useState({ app: true, email: true, whatsapp: false, sms: false, tips: false });
  const set = (k: keyof typeof s) => (v: boolean) => setS({ ...s, [k]: v });
  return (
    <Card className="max-w-xl">
      <h2 className="font-display text-xl text-navy-900">How should we reach you?</h2>
      <p className="mt-1 text-sm text-navy-600">Counsellors only contact you through channels you switch on. These switches are a demo and are not saved.</p>
      <div className="mt-4 divide-y divide-navy-100">
        <Toggle checked={s.app} onChange={set("app")} label="Alerts in this portal" description="Updates about your enquiries and applications." />
        <Toggle checked={s.email} onChange={set("email")} label="Email" description="Application updates and counselling reminders." />
        <Toggle checked={s.whatsapp} onChange={set("whatsapp")} label="WhatsApp" description="Quick messages from your counsellor." />
        <Toggle checked={s.sms} onChange={set("sms")} label="SMS" description="Short reminders for sessions and deadlines." />
        <Toggle checked={s.tips} onChange={set("tips")} label="Tips and guides" description="Occasional articles about admissions. Optional." />
      </div>
    </Card>
  );
}

function PrivacyPanel() {
  const [open, setOpen] = useState<null | "export" | "delete">(null);
  return (
    <div className="max-w-xl space-y-6">
      <Card>
        <h2 className="font-display text-xl text-navy-900">Your data</h2>
        <p className="mt-1 text-sm text-navy-700">You can ask for a copy of your information, or ask us to delete your account. In this demo the buttons only show how it will work.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="ghost" onClick={() => setOpen("export")}>Request my data</Button>
          <Button variant="ghost" onClick={() => setOpen("delete")}>Delete my account</Button>
        </div>
      </Card>
      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        title={open === "delete" ? "Delete your account?" : "Request a copy of your data"}
        description="This is a demo. Nothing is requested, sent or deleted."
        footer={<Button onClick={() => setOpen(null)}>Close</Button>}
      >
        <Alert variant="demo">{open === "delete" ? "In the real portal you will be asked to confirm, and your information will be removed as described in the Privacy Policy." : "In the real portal we will prepare your information and tell you when it is ready."}</Alert>
      </Modal>
    </div>
  );
}

export function SettingsTabs() {
  return (
    <Tabs
      label="Settings sections"
      items={[
        { id: "security", label: "Password", content: <SecurityPanel /> },
        { id: "notify", label: "Contact preferences", content: <NotificationPanel /> },
        { id: "privacy", label: "Privacy", content: <PrivacyPanel /> },
      ]}
    />
  );
}
