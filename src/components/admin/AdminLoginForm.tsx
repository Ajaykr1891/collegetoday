"use client";

import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { destinationAfterSignIn, postJson } from "@/lib/auth-client";
import { isValidEmail } from "@/lib/validation";

export function AdminLoginForm() {
  const [v, setV] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    if (!v.password) next.password = "Enter your password.";
    setErrors(next);
    setProblem("");
    if (Object.keys(next).length) return;

    setBusy(true);
    const result = await postJson<{ home: string }>("/api/auth/login", { email: v.email, password: v.password, area: "staff" });
    if (result.ok) {
      // A full page load makes sure the new sign-in is used everywhere straight away.
      window.location.assign(destinationAfterSignIn(result.data.home, "admin"));
      return;
    }
    setBusy(false);
    setProblem(result.status === 503 ? "Sign-in is not available yet." : result.message);
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
      <h1 className="font-display text-3xl text-navy-900">Admin login</h1>
      <p className="mt-2 text-sm text-navy-700/80">For College Today staff only.</p>
      <form onSubmit={submit} noValidate className="mt-7 grid gap-5">
        <Field id="admin-email" label="Work email" error={errors.email}>
          <TextInput id="admin-email" type="email" autoComplete="username" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
        </Field>
        <Field id="admin-password" label="Password" error={errors.password}>
          <PasswordInput id="admin-password" autoComplete="current-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} error={errors.password} />
        </Field>
        {problem && <Alert variant="danger" title="Could not sign you in">{problem}</Alert>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Log in"}</Button>
      </form>
    </div>
  );
}
