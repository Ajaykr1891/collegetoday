"use client";

import { useState } from "react";
import Link from "next/link";
import { Field } from "@/components/ui/Field";
import { Checkbox, TextInput } from "@/components/ui/Controls";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { destinationAfterSignIn, postJson } from "@/lib/auth-client";
import { passwordProblem } from "@/lib/password-rules";
import { isValidEmail, isValidPhone } from "@/lib/validation";

type Errors = Record<string, string>;

function Card({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
      <h1 className="font-display text-3xl text-navy-900">{title}</h1>
      <p className="mt-2 text-sm text-navy-700/80">{subtitle}</p>
      <div className="mt-7">{children}</div>
    </div>
  );
}

export function LoginForm() {
  const [v, setV] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    if (!v.password) next.password = "Enter your password.";
    setErrors(next);
    setProblem("");
    if (Object.keys(next).length) return;

    setBusy(true);
    const result = await postJson<{ home: string }>("/api/auth/login", { email: v.email, password: v.password, area: "student" });
    if (result.ok) {
      window.location.assign(destinationAfterSignIn(result.data.home, "student"));
      return;
    }
    setBusy(false);
    setProblem(result.status === 503 ? "Sign-in is not available yet." : result.message);
  }

  return (
    <Card title="Student login" subtitle="Sign in to see your saved colleges, applications and counselling plan.">
      <form onSubmit={submit} noValidate className="grid gap-5">
        <Field id="login-email" label="Email" error={errors.email}>
          <TextInput id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
        </Field>
        <Field id="login-password" label="Password" error={errors.password}>
          <PasswordInput id="login-password" autoComplete="current-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} error={errors.password} />
        </Field>
        <div className="flex justify-end text-sm"><Link href="/student/forgot-password" className="font-semibold text-navy-500 hover:underline">Forgot password?</Link></div>
        {problem && <Alert variant="danger" title="Could not sign you in">{problem}</Alert>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Signing in…" : "Log in"}</Button>
        <p className="text-center text-sm text-navy-600">New here? <Link href="/student/register" className="font-bold text-navy-900 hover:underline">Create an account</Link></p>
      </form>
    </Card>
  );
}

export function RegisterForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", password: "", confirm: "", agree: false });
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (v.name.trim().length < 3) next.name = "Enter your full name (at least 3 characters).";
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(v.phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    const weak = passwordProblem(v.password, 8, { email: v.email, name: v.name });
    if (weak) next.password = weak;
    if (v.confirm !== v.password) next.confirm = "The two passwords do not match.";
    if (!v.agree) next.agree = "Please tick the box to continue.";
    setErrors(next);
    setProblem("");
    if (Object.keys(next).length) return;

    setBusy(true);
    const result = await postJson<{ home: string }>("/api/auth/register", { name: v.name, email: v.email, phone: v.phone, password: v.password, agree: v.agree });
    if (result.ok) {
      window.location.assign(result.data.home);
      return;
    }
    setBusy(false);
    if (result.status === 409) setErrors({ email: result.message });
    else if (Object.keys(result.fields).length) setErrors(result.fields);
    else setProblem(result.status === 503 ? "Registration is not available yet." : result.message);
  }

  return (
    <Card title="Create your account" subtitle="Free for students. It takes about a minute.">
      <form onSubmit={submit} noValidate className="grid gap-5">
        <Field id="reg-name" label="Full name" error={errors.name}>
          <TextInput id="reg-name" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} error={errors.name} />
        </Field>
        <Field id="reg-email" label="Email" error={errors.email}>
          <TextInput id="reg-email" type="email" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
        </Field>
        <Field id="reg-phone" label="Mobile number" error={errors.phone}>
          <TextInput id="reg-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })} error={errors.phone} />
        </Field>
        <Field id="reg-password" label="Password" error={errors.password} hint="At least 8 characters">
          <PasswordInput id="reg-password" autoComplete="new-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} error={errors.password} />
        </Field>
        <Field id="reg-confirm" label="Confirm password" error={errors.confirm}>
          <PasswordInput id="reg-confirm" autoComplete="new-password" value={v.confirm} onChange={(e) => setV({ ...v, confirm: e.target.value })} error={errors.confirm} />
        </Field>
        <Checkbox
          id="reg-agree"
          checked={v.agree}
          onChange={(e) => setV({ ...v, agree: e.target.checked })}
          error={errors.agree}
          label={<>I agree to the <Link href="/terms" className="font-semibold text-navy-500 underline">Terms</Link> and <Link href="/privacy-policy" className="font-semibold text-navy-500 underline">Privacy Policy</Link>.</>}
        />
        {problem && <Alert variant="danger" title="Could not create your account">{problem}</Alert>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
        <p className="text-center text-sm text-navy-600">Already registered? <Link href="/student/login" className="font-bold text-navy-900 hover:underline">Log in</Link></p>
      </form>
    </Card>
  );
}

/** Password reset by email needs an email service, which is not set up yet. This screen says so honestly. */
export function ForgotPasswordForm() {
  return (
    <Card title="Reset your password" subtitle="Password reset by email is not available yet.">
      <div className="space-y-5">
        <Alert variant="info" title="Please contact us">
          We cannot send reset emails yet. Call or message College Today and we will help you get back into your account.
        </Alert>
        <Button href="/contact" size="lg" className="w-full">Contact College Today</Button>
        <p className="text-center text-sm text-navy-600"><Link href="/student/login" className="font-bold text-navy-900 hover:underline">← Back to login</Link></p>
      </div>
    </Card>
  );
}
