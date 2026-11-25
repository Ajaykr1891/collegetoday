"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, FlaskConical, Loader2, Lock, MessageCircle, Phone, Send } from "lucide-react";
import clsx from "clsx";
import type { EnquiryPayload } from "@/types";
import { courseOptions } from "@/data/courses";
import { siteConfig, whatsappLink } from "@/data/site";
import { validateEnquiry, type EnquiryErrors } from "@/lib/validation";
import { submitEnquiry } from "@/lib/api";
import { Checkbox } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";

type TextKey = Exclude<keyof EnquiryPayload, "consent">;

const empty: EnquiryPayload = { fullName: "", phone: "", email: "", course: "", city: "", message: "", consent: false };

const inputClass = (error?: string) =>
  clsx(
    "w-full rounded-xl border bg-navy-50 px-4 py-3.5 text-sm font-medium text-navy-900 placeholder:font-normal placeholder:text-navy-500 transition focus:bg-white focus:outline-none focus:ring-4",
    error
      ? "border-danger-600 focus:ring-danger-600/15"
      : "border-transparent hover:border-navy-200 focus:border-navy-500 focus:ring-navy-500/15",
  );

const labelClass = "mb-2 block text-xs font-bold uppercase tracking-wider text-navy-700";

type Status = "idle" | "submitting" | "sent" | "demo" | "error";

export function EnquiryForm({ compact = false, id = "enquiry" }: { compact?: boolean; id?: string }) {
  const [values, setValues] = useState<EnquiryPayload>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (key: TextKey, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (errors[key]) setErrors((e) => ({ ...e, [key]: validateEnquiry(next)[key] }));
  };

  const onBlur = (key: keyof EnquiryPayload) =>
    setErrors((e) => ({ ...e, [key]: validateEnquiry(values)[key] }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("submitting");
    try {
      const result = await submitEnquiry(values);
      // Only claim success when the enquiry really reached a server.
      setStatus(result.delivered ? "sent" : "demo");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div id={id} className="flex flex-col items-center rounded-3xl bg-white p-10 text-center shadow-lift" role="status">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success-50">
          <CheckCircle2 className="h-9 w-9 text-success-600" aria-hidden />
        </span>
        <h3 className="font-display mt-5 text-2xl text-navy-900">Thank you</h3>
        <p className="mt-2 text-navy-700/80">Your enquiry has been received. A College Today counsellor will contact you.</p>
        <button type="button" onClick={() => { setValues(empty); setStatus("idle"); }} className="mt-6 text-sm font-bold text-navy-900 underline decoration-saffron-500 decoration-2 underline-offset-4 hover:text-saffron-700">
          Submit another enquiry
        </button>
      </div>
    );
  }

  if (status === "demo") {
    return (
      <div id={id} className="rounded-3xl bg-white p-8 text-center shadow-lift sm:p-10" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-saffron-100">
          <FlaskConical className="h-8 w-8 text-saffron-700" aria-hidden />
        </span>
        <h3 className="font-display mt-5 text-2xl text-navy-900">Form checked - not sent</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-navy-700/80">
          This website is still in its preview stage, so your details were <strong>not sent or saved</strong>. To reach a counsellor now, call or message us.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href={siteConfig.phoneHref} external variant="secondary"><Phone className="h-4 w-4" aria-hidden /> Call {siteConfig.phones[0].display}</Button>
          <Button href={whatsappLink()} external variant="whatsapp"><MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp</Button>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-bold text-navy-900 underline decoration-saffron-500 decoration-2 underline-offset-4 hover:text-saffron-700">
          Back to the form
        </button>
      </div>
    );
  }

  const field = (key: TextKey, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`${id}-${key}`} className={labelClass}>{label}</label>
      <input
        id={`${id}-${key}`}
        name={key}
        value={values[key] ?? ""}
        onChange={(e) => set(key, e.target.value)}
        onBlur={() => onBlur(key)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
        className={inputClass(errors[key])}
        {...props}
      />
      {errors[key] && <p id={`${id}-${key}-error`} className="mt-1.5 text-xs font-medium text-danger-600">{errors[key]}</p>}
    </div>
  );

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="relative overflow-hidden rounded-3xl bg-white p-6 text-left shadow-lift sm:p-9">
      <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy-900 via-navy-500 to-saffron-500" aria-hidden />
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-700">Free · No obligation</p>
      <h3 className="font-display mt-2 text-2xl text-navy-900 sm:text-3xl">Book your counselling session</h3>
      <p className="mb-7 mt-2 text-sm text-navy-700/80">Tell us a little about you and a counsellor will call you back.</p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">{field("fullName", "Full name", { placeholder: "e.g. Ananya Verma", autoComplete: "name" })}</div>
        {field("phone", "Mobile number", { placeholder: "98765 43210", type: "tel", inputMode: "tel", autoComplete: "tel" })}
        {field("email", "Email", { placeholder: "you@example.com", type: "email", autoComplete: "email" })}

        <div>
          <label htmlFor={`${id}-course`} className={labelClass}>Course of interest</label>
          <select
            id={`${id}-course`}
            name="course"
            value={values.course}
            onChange={(e) => set("course", e.target.value)}
            onBlur={() => onBlur("course")}
            aria-invalid={!!errors.course}
            aria-describedby={errors.course ? `${id}-course-error` : undefined}
            className={inputClass(errors.course)}
          >
            <option value="">Select a course</option>
            {courseOptions.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.course && <p id={`${id}-course-error`} className="mt-1.5 text-xs font-medium text-danger-600">{errors.course}</p>}
        </div>
        {field("city", "Your city", { placeholder: "e.g. Lucknow", autoComplete: "address-level2" })}

        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-message`} className={labelClass}>
              Message <span className="font-normal normal-case tracking-normal text-navy-500">(optional)</span>
            </label>
            <textarea
              id={`${id}-message`}
              name="message"
              rows={3}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Your percentage, preferred location or budget"
              aria-describedby={errors.message ? `${id}-message-error` : undefined}
              className={inputClass(errors.message)}
            />
            {errors.message && <p id={`${id}-message-error`} className="mt-1.5 text-xs font-medium text-danger-600">{errors.message}</p>}
          </div>
        )}

        <Checkbox
          id={`${id}-consent`}
          className="sm:col-span-2"
          checked={values.consent}
          onChange={(e) => {
            const next = { ...values, consent: e.target.checked };
            setValues(next);
            if (errors.consent) setErrors((er) => ({ ...er, consent: validateEnquiry(next).consent }));
          }}
          error={errors.consent}
          label={
            <>
              I agree that College Today may contact me by phone, WhatsApp, SMS or email about my enquiry, and I have read the{" "}
              <Link href="/privacy-policy" className="font-semibold text-navy-500 underline">Privacy Policy</Link>.
            </>
          }
        />
      </div>

      {status === "error" && (
        <p className="mt-5 rounded-xl bg-danger-50 p-3 text-sm text-danger-700" role="alert">
          Something went wrong. Please try again or reach us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group/btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-saffron-500 px-6 py-4 text-[15px] font-bold text-navy-950 shadow-[0_10px_24px_-8px_rgba(255,138,36,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-saffron-400 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Checking…</>
        ) : (
          <>Request Free Callback <Send className="h-4 w-4 transition group-hover/btn:translate-x-1" aria-hidden /></>
        )}
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-navy-500">
        <Lock className="h-3 w-3" aria-hidden /> Your details are used only to contact you about counselling.
      </p>
    </form>
  );
}
