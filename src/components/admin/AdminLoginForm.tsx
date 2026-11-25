"use client";

import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { isValidEmail } from "@/lib/validation";

export function AdminLoginForm() {
  const [v, setV] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    if (!v.password) next.password = "Enter your password.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
      <h1 className="font-display text-3xl text-navy-900">Admin login</h1>
      <p className="mt-2 text-sm text-navy-700/80">For College Today staff only.</p>
      <div className="mt-7">
        {done ? (
          <div className="space-y-4" role="status">
            <Alert variant="demo" title="Demo only">No sign-in happened because staff accounts and roles are not built yet. Use the demo console to look around.</Alert>
            <Button href="/admin" className="w-full">Open the demo console</Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-5">
            <Field id="admin-email" label="Work email" error={errors.email}>
              <TextInput id="admin-email" type="email" autoComplete="username" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
            </Field>
            <Field id="admin-password" label="Password" error={errors.password}>
              <PasswordInput id="admin-password" autoComplete="current-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} error={errors.password} />
            </Field>
            <Button type="submit" size="lg" className="w-full">Log in</Button>
          </form>
        )}
      </div>
    </div>
  );
}
