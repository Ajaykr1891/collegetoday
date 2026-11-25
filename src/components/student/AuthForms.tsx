"use client";

import { useState } from "react";
import Link from "next/link";
import { Field } from "@/components/ui/Field";
import { Checkbox, TextInput } from "@/components/ui/Controls";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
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

/** Shown after a form passes validation. It is honest: no account, sign-in or email exists yet. */
function DemoOutcome({ message }: { message: string }) {
  return (
    <div className="space-y-4" role="status">
      <Alert variant="demo" title="Demo only">{message}</Alert>
      <Button href="/student" className="w-full">Open the demo dashboard</Button>
    </div>
  );
}

export function LoginForm() {
  const [v, setV] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    if (!v.password) next.password = "Enter your password.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
  }

  return (
    <Card title="Student login" subtitle="Sign in to see your saved colleges, applications and counselling plan.">
      {done ? (
        <DemoOutcome message="Your details were checked, but no sign-in happened because accounts are not built yet. You can look around with the demo dashboard." />
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-5">
          <Field id="login-email" label="Email" error={errors.email}>
            <TextInput id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} error={errors.email} />
          </Field>
          <Field id="login-password" label="Password" error={errors.password}>
            <PasswordInput id="login-password" autoComplete="current-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} error={errors.password} />
          </Field>
          <div className="flex justify-end text-sm"><Link href="/student/forgot-password" className="font-semibold text-navy-500 hover:underline">Forgot password?</Link></div>
          <Button type="submit" size="lg" className="w-full">Log in</Button>
          <p className="text-center text-sm text-navy-600">New here? <Link href="/student/register" className="font-bold text-navy-900 hover:underline">Create an account</Link></p>
        </form>
      )}
    </Card>
  );
}

export function RegisterForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", password: "", confirm: "", agree: false });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (v.name.trim().length < 3) next.name = "Enter your full name (at least 3 characters).";
    if (!isValidEmail(v.email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(v.phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (v.password.length < 8) next.password = "Use at least 8 characters.";
    if (v.confirm !== v.password) next.confirm = "The two passwords do not match.";
    if (!v.agree) next.agree = "Please tick the box to continue.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
  }

  return (
    <Card title="Create your account" subtitle="Free for students. It takes about a minute.">
      {done ? (
        <DemoOutcome message="Everything looks valid, but no account was created because registration is not built yet." />
      ) : (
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
          <Button type="submit" size="lg" className="w-full">Create account</Button>
          <p className="text-center text-sm text-navy-600">Already registered? <Link href="/student/login" className="font-bold text-navy-900 hover:underline">Log in</Link></p>
        </form>
      )}
    </Card>
  );
}

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const bad = !isValidEmail(email);
    setError(bad ? "Enter a valid email address." : "");
    setDone(!bad);
  }

  return (
    <Card title="Reset your password" subtitle="Enter your email and we will send you a link to choose a new password.">
      {done ? (
        <DemoOutcome message="No email was sent, because password reset is not built yet." />
      ) : (
        <form onSubmit={submit} noValidate className="grid gap-5">
          <Field id="forgot-email" label="Email" error={error}>
            <TextInput id="forgot-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
          </Field>
          <Button type="submit" size="lg" className="w-full">Send reset link</Button>
          <p className="text-center text-sm text-navy-600"><Link href="/student/login" className="font-bold text-navy-900 hover:underline">← Back to login</Link></p>
        </form>
      )}
    </Card>
  );
}
