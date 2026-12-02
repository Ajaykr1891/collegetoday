"use client";

import { useState } from "react";
import { FileImage, Plus, Trash2, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { Checkbox, SelectInput, TextArea, TextInput } from "@/components/ui/Controls";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import {
  categories, degreeLevels, entranceExams, facilityOptions, genderOptions, hostelOptions, indiaStatesAndUts,
  institutionKinds, ownerships, streams,
} from "@/data/directory/catalog";
import type {
  AdmissionStatus, CategorySlug, DegreeLevel, DirectoryCollege, GenderPolicy, HostelInfo, InstitutionKind, Ownership,
  RecognitionState, Stream, VerificationStatus,
} from "@/types/directory";

type Errors = Record<string, string>;
interface CourseRow { name: string; level: DegreeLevel; stream: Stream; duration: string; exam: string; fee: string }
interface RecogRow { body: string; state: RecognitionState; evidence: string }
type FileKey = "logo" | "cover" | "gallery";

const isHttps = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.trim());
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const AISHE = /^[CUS]-\d{1,6}$/i; // C = college, U = university, S = standalone institution
const MAX_BYTES = 2 * 1024 * 1024;
const blankCourse = (): CourseRow => ({ name: "", level: "UG", stream: "Engineering & Technology", duration: "", exam: "", fee: "" });

const initial = (c?: DirectoryCollege) => ({
  name: c?.name ?? "", kind: (c?.kind ?? "College") as InstitutionKind, ownership: (c?.ownership ?? "Private") as Ownership,
  categories: (c?.categories ?? []) as CategorySlug[], aishe: c?.aisheCode ?? "", website: c?.website ?? "",
  state: c?.state ?? "", city: c?.city ?? "", district: c?.district ?? "", address: c?.address ?? "", pincode: c?.pincode ?? "",
  phone: c?.phone ?? "", email: c?.email ?? "", affiliation: c?.affiliatingUniversity ?? "",
  eligibility: c?.eligibilityNote ?? "", process: c?.admissionProcess.join("\n") ?? "",
  facilities: c?.facilities ?? [], hostel: (c?.hostel ?? "Not provided") as HostelInfo, gender: (c?.gender ?? "Not provided") as GenderPolicy,
  admission: (c?.admissionStatus ?? "NOT_ANNOUNCED") as AdmissionStatus, placement: c?.placementNote ?? "", feeSource: "",
  status: (c?.verification.status ?? "UNVERIFIED") as VerificationStatus, srcName: c?.verification.source?.name ?? "",
  srcUrl: c?.verification.source?.url ?? "", srcDate: c?.verification.source?.date ?? "", verifiedOn: c?.verification.verifiedOn ?? "",
  verifiedBy: c?.verification.verifiedBy ?? "", active: c?.active ?? true,
});

/**
 * Add or edit a directory record. Fees, recognition and "verified" can only be switched on together
 * with the evidence that supports them. Nothing is stored: a valid form only confirms the checks passed.
 */
export function DirectoryForm({ college }: { college?: DirectoryCollege }) {
  const [v, setV] = useState(() => initial(college));
  const [courses, setCourses] = useState<CourseRow[]>(() =>
    college?.courses.map((c) => ({ name: c.name, level: c.level, stream: c.stream, duration: c.duration ?? "", exam: c.entranceExam ?? "", fee: c.feePerYear === null ? "" : String(c.feePerYear) })) ?? [blankCourse()],
  );
  const [recog, setRecog] = useState<RecogRow[]>(() => college?.recognition.map((r) => ({ body: r.body, state: r.state, evidence: r.evidence ?? "" })) ?? []);
  const [files, setFiles] = useState<Partial<Record<FileKey, string[]>>>({});
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);

  const touch = () => setChecked(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setV({ ...v, [k]: e.target.value }); touch(); };
  const toggleIn = <T extends string>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const updateCourse = (i: number, patch: Partial<CourseRow>) => { setCourses(courses.map((c, j) => (j === i ? { ...c, ...patch } : c))); touch(); };
  const updateRecog = (i: number, patch: Partial<RecogRow>) => { setRecog(recog.map((c, j) => (j === i ? { ...c, ...patch } : c))); touch(); };

  function pick(kind: FileKey, list: FileList | null) {
    if (!list || list.length === 0) return;
    const names: string[] = [];
    const next: Errors = { ...errors };
    delete next[kind];
    for (const f of Array.from(list)) {
      if (!/\.(jpe?g|png|webp)$/i.test(f.name)) next[kind] = "Use a JPG, PNG or WebP image.";
      else if (f.size > MAX_BYTES) next[kind] = "Each image must be 2 MB or smaller.";
      else names.push(f.name);
    }
    setErrors(next);
    setFiles((s) => ({ ...s, [kind]: kind === "gallery" ? [...(s.gallery ?? []), ...names].slice(0, 6) : names.slice(0, 1) }));
    touch();
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Errors = {};
    if (v.name.trim().length < 3) n.name = "Enter the institution name.";
    if (v.categories.length === 0) n.categories = "Choose at least one category.";
    if (v.aishe.trim() && !AISHE.test(v.aishe.trim())) n.aishe = "Use the AISHE format, such as C-12345 or U-1234.";
    if (v.website.trim() && !isHttps(v.website)) n.website = "Use a full https:// address, or leave it blank.";
    if (!v.state) n.state = "Select the state or union territory.";
    if (!v.city.trim()) n.city = "Enter the city.";
    if (v.pincode.trim() && !/^\d{6}$/.test(v.pincode.trim())) n.pincode = "A PIN code has 6 digits.";
    if (v.phone.trim() && !/^\+?[\d\s-]{8,15}$/.test(v.phone.trim())) n.phone = "Enter a valid phone number.";
    if (v.email.trim() && !isEmail(v.email)) n.email = "Enter a valid e-mail address.";
    if (v.process.length > 1200) n.process = "Keep the admission steps under 1,200 characters.";

    let anyFee = false;
    courses.forEach((c, i) => {
      if (!c.name.trim()) n[`course-${i}-name`] = "Enter the course name.";
      if (c.fee.trim()) {
        anyFee = true;
        if (!/^\d+$/.test(c.fee.trim())) n[`course-${i}-fee`] = "Enter whole rupees, numbers only.";
      }
    });
    if (anyFee && !v.feeSource.trim()) n.feeSource = "Say where the fee figures came from (for example a fee notice and its date).";
    recog.forEach((r, i) => {
      if (!r.body.trim()) n[`recog-${i}-body`] = "Name the approving body.";
      if (r.state === "VERIFIED" && !r.evidence.trim()) n[`recog-${i}-evidence`] = "A verified recognition needs its source.";
    });

    if (v.status === "VERIFIED") {
      if (!v.srcName.trim()) n.srcName = "Name the source you checked.";
      if (!isHttps(v.srcUrl)) n.srcUrl = "Add the official page address (https://).";
      if (!v.srcDate) n.srcDate = "Enter the date of the source.";
      else {
        const cutoff = new Date();
        cutoff.setMonth(cutoff.getMonth() - 12);
        if (new Date(v.srcDate) < cutoff) n.srcDate = "This source is over 12 months old. Use a newer source or mark the record Outdated.";
        if (new Date(v.srcDate) > new Date()) n.srcDate = "The source date cannot be in the future.";
      }
      if (!v.verifiedBy.trim()) n.verifiedBy = "Who checked it?";
      if (!v.verifiedOn) n.verifiedOn = "When was it checked?";
    }
    setErrors(n);
    setChecked(Object.keys(n).length === 0);
  }

  const t = (k: keyof typeof v, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <Field id={`df-${k}`} label={label} error={errors[k]} hint={hint}>
      <TextInput id={`df-${k}`} value={String(v[k])} onChange={set(k)} error={errors[k]} {...props} />
    </Field>
  );
  const sel = (k: keyof typeof v, label: string, opts: readonly string[], blank?: string) => (
    <Field id={`df-${k}`} label={label} error={errors[k]}>
      <SelectInput id={`df-${k}`} value={String(v[k])} onChange={set(k)} error={errors[k]}>
        {blank && <option value="">{blank}</option>}
        {opts.map((o) => <option key={o}>{o}</option>)}
      </SelectInput>
    </Field>
  );

  const fileField = (kind: FileKey, label: string, multiple = false) => (
    <Field id={`df-file-${kind}`} label={label} error={errors[kind]} hint="JPG, PNG or WebP, up to 2 MB. Nothing is uploaded in this demo.">
      <div className="flex flex-wrap items-center gap-3">
        <input id={`df-file-${kind}`} type="file" multiple={multiple} accept=".jpg,.jpeg,.png,.webp" className="peer sr-only" onChange={(e) => { pick(kind, e.target.files); e.target.value = ""; }} />
        <label htmlFor={`df-file-${kind}`} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2.5 text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-saffron-500">
          <FileImage className="h-4 w-4" aria-hidden /> Choose {multiple ? "images" : "image"}
        </label>
        {(files[kind] ?? []).map((name) => (
          <span key={name} className="inline-flex min-w-0 items-center gap-1 rounded-full bg-navy-50 py-1 pl-3 text-sm text-navy-700">
            <span className="truncate">{name}</span>
            <button type="button" aria-label={`Remove ${name}`} onClick={() => setFiles((s) => ({ ...s, [kind]: (s[kind] ?? []).filter((x) => x !== name) }))} className="rounded-full p-2.5 hover:bg-danger-50"><X className="h-4 w-4" aria-hidden /></button>
          </span>
        ))}
      </div>
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      {college?.isDemo && <Alert variant="demo" title="Sample record">This is a fictional DEMO institution. Any change here is for practice only.</Alert>}

      <Card>
        <h2 className="font-display text-xl text-navy-900">Basic details</h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">{t("name", "Institution name")}</div>
          {sel("kind", "College or university", institutionKinds)}
          {sel("ownership", "Ownership", ownerships)}
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-navy-700">Categories</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <Checkbox key={c.slug} id={`df-cat-${c.slug}`} label={c.label} checked={v.categories.includes(c.slug)} onChange={() => { setV({ ...v, categories: toggleIn(v.categories, c.slug) }); touch(); }} />
              ))}
            </div>
            {errors.categories && <p className="mt-2 text-xs font-medium text-danger-600" role="alert">{errors.categories}</p>}
          </fieldset>
          {t("aishe", "AISHE code", { placeholder: "C-12345" }, "Optional. Enter only a code you have seen in an official list.")}
          {t("website", "Official website", { placeholder: "https://" })}
          {t("affiliation", "Affiliating university", {}, "Leave blank if unknown. Ownership is set separately above.")}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Location and contact</h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {sel("state", "State or union territory", indiaStatesAndUts, "Select")}
          {t("city", "City")}
          {t("district", "District")}
          {t("pincode", "PIN code", { inputMode: "numeric", maxLength: 6 })}
          <div className="sm:col-span-2">{t("address", "Address")}</div>
          {t("phone", "Official phone", { type: "tel" })}
          {t("email", "Official e-mail", { type: "email" })}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Courses and fees</h2>
        <p className="mt-1 text-sm text-navy-600">Add a fee only if you have a fee notice for it. Leave it blank otherwise and the public page will say “Not provided”.</p>
        <div className="mt-5 space-y-5">
          {courses.map((c, i) => (
            <fieldset key={i} className="rounded-2xl border border-navy-100 p-4">
              <legend className="px-2 text-sm font-bold text-navy-900">Course {i + 1}</legend>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Field id={`df-c${i}-name`} label="Course name" error={errors[`course-${i}-name`]}><TextInput id={`df-c${i}-name`} value={c.name} onChange={(e) => updateCourse(i, { name: e.target.value })} error={errors[`course-${i}-name`]} /></Field>
                <Field id={`df-c${i}-level`} label="Degree level"><SelectInput id={`df-c${i}-level`} value={c.level} onChange={(e) => updateCourse(i, { level: e.target.value as DegreeLevel })}>{degreeLevels.map((l) => <option key={l}>{l}</option>)}</SelectInput></Field>
                <Field id={`df-c${i}-stream`} label="Stream"><SelectInput id={`df-c${i}-stream`} value={c.stream} onChange={(e) => updateCourse(i, { stream: e.target.value as Stream })}>{streams.map((s) => <option key={s}>{s}</option>)}</SelectInput></Field>
                <Field id={`df-c${i}-duration`} label="Standard length"><TextInput id={`df-c${i}-duration`} value={c.duration} placeholder="For example 4 years" onChange={(e) => updateCourse(i, { duration: e.target.value })} /></Field>
                <Field id={`df-c${i}-exam`} label="Entrance exam"><SelectInput id={`df-c${i}-exam`} value={c.exam} onChange={(e) => updateCourse(i, { exam: e.target.value })}><option value="">Not provided</option>{entranceExams.map((x) => <option key={x}>{x}</option>)}</SelectInput></Field>
                <Field id={`df-c${i}-fee`} label="Fee per year (₹)" error={errors[`course-${i}-fee`]}><TextInput id={`df-c${i}-fee`} inputMode="numeric" value={c.fee} onChange={(e) => updateCourse(i, { fee: e.target.value })} error={errors[`course-${i}-fee`]} /></Field>
              </div>
              {courses.length > 1 && (
                <button type="button" onClick={() => { setCourses(courses.filter((_, j) => j !== i)); touch(); }} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-danger-700 hover:underline">
                  <Trash2 className="h-4 w-4" aria-hidden /> Remove course {i + 1}
                </button>
              )}
            </fieldset>
          ))}
          <Button variant="ghost" onClick={() => { setCourses([...courses, blankCourse()]); touch(); }}><Plus className="h-4 w-4" aria-hidden /> Add course</Button>
          <div>{t("feeSource", "Where did the fee figures come from?", {}, "Required when any fee is entered. For example the college fee notice and its date.")}</div>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Eligibility, admission and facilities</h2>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><Field id="df-eligibility" label="Eligibility"><TextArea id="df-eligibility" rows={3} value={v.eligibility} onChange={set("eligibility")} /></Field></div>
          <div className="sm:col-span-2"><Field id="df-process" label="Admission process (one step per line)" error={errors.process}><TextArea id="df-process" rows={4} value={v.process} onChange={set("process")} error={errors.process} /></Field></div>
          {sel("hostel", "Hostel", hostelOptions)}
          {sel("gender", "Who can study here", genderOptions)}
          <Field id="df-admission" label="Admission status">
            <SelectInput id="df-admission" value={v.admission} onChange={set("admission")}>
              <option value="NOT_ANNOUNCED">Not announced</option><option value="NOT_PROVIDED">Not provided</option><option value="OPEN">Admissions open</option><option value="CLOSED">Admissions closed</option>
            </SelectInput>
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-navy-700">Facilities</legend>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {facilityOptions.map((f) => <Checkbox key={f} id={`df-fac-${f}`} label={f} checked={v.facilities.includes(f)} onChange={() => { setV({ ...v, facilities: toggleIn(v.facilities, f) }); touch(); }} />)}
            </div>
          </fieldset>
          <div className="sm:col-span-2"><Field id="df-placement" label="Placement information" hint="Only verified, sourced facts. Leave blank if there are none."><TextArea id="df-placement" rows={3} value={v.placement} onChange={set("placement")} /></Field></div>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Recognition and accreditation</h2>
        <p className="mt-1 text-sm text-navy-600">Add each approval with where you saw it. A recognition is “Verified” only with a source.</p>
        <div className="mt-5 space-y-4">
          {recog.map((r, i) => (
            <fieldset key={i} className="rounded-2xl border border-navy-100 p-4">
              <legend className="px-2 text-sm font-bold text-navy-900">Approval {i + 1}</legend>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field id={`df-r${i}-body`} label="Approving body" error={errors[`recog-${i}-body`]}><TextInput id={`df-r${i}-body`} value={r.body} onChange={(e) => updateRecog(i, { body: e.target.value })} error={errors[`recog-${i}-body`]} /></Field>
                <Field id={`df-r${i}-state`} label="Status"><SelectInput id={`df-r${i}-state`} value={r.state} onChange={(e) => updateRecog(i, { state: e.target.value as RecognitionState })}><option value="CLAIMED">Claimed, not verified</option><option value="VERIFIED">Verified</option></SelectInput></Field>
                <Field id={`df-r${i}-evidence`} label="Source" error={errors[`recog-${i}-evidence`]}><TextInput id={`df-r${i}-evidence`} value={r.evidence} onChange={(e) => updateRecog(i, { evidence: e.target.value })} error={errors[`recog-${i}-evidence`]} /></Field>
              </div>
              <button type="button" onClick={() => { setRecog(recog.filter((_, j) => j !== i)); touch(); }} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-danger-700 hover:underline"><Trash2 className="h-4 w-4" aria-hidden /> Remove approval {i + 1}</button>
            </fieldset>
          ))}
          <Button variant="ghost" onClick={() => { setRecog([...recog, { body: "", state: "CLAIMED", evidence: "" }]); touch(); }}><Plus className="h-4 w-4" aria-hidden /> Add approval</Button>
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Images</h2>
        <div className="mt-5 grid grid-cols-1 gap-5">
          {fileField("logo", "Logo")}
          {fileField("cover", "Cover image")}
          {fileField("gallery", "Gallery (up to 6)", true)}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Source and verification</h2>
        <p className="mt-1 text-sm text-navy-600">Every record keeps its source name, address and date. A record shown as Verified needs all of them, and the source must be under 12 months old.</p>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field id="df-status" label="Verification status">
            <SelectInput id="df-status" value={v.status} onChange={set("status")}>
              <option value="UNVERIFIED">Unverified</option><option value="NEEDS_REVIEW">Needs review</option><option value="OUTDATED">Outdated</option><option value="VERIFIED">Verified</option>
            </SelectInput>
          </Field>
          {t("srcName", "Source name", {}, "For example “UGC list”, “AICTE approval list” or “College fee notice”.")}
          {t("srcUrl", "Source page address", { placeholder: "https://" })}
          {t("srcDate", "Source date", { type: "date" })}
          {t("verifiedBy", "Verified by")}
          {t("verifiedOn", "Verified on", { type: "date" })}
        </div>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Listing</h2>
        <div className="mt-2 divide-y divide-navy-100">
          <Toggle checked={v.active} onChange={(a) => { setV({ ...v, active: a }); touch(); }} label="Listing is active" description="Inactive listings disappear from the public site but stay here." />
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">{college ? "Save changes (demo)" : "Add college (demo)"}</Button>
        <Button href="/admin/directory" variant="ghost">Back to the directory</Button>
      </div>
      {checked && <Alert variant="demo" title="Nothing was saved">All checks passed, but this demo does not store records.</Alert>}
    </form>
  );
}
