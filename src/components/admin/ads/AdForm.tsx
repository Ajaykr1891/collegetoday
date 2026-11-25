"use client";

import { useState } from "react";
import { FileImage, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextArea, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { PlacementPreview } from "./PlacementPreview";
import { forbiddenClaim } from "./adShared";
import { adPackages, advertisers, getPackage, placements, type Ad, type ApprovalStatus, type Lifecycle, type PaymentStatus, type PlacementId } from "@/data/demo/ads";
import { courses } from "@/data/courses";
import { collegeStates } from "@/data/colleges";
import { statusMap } from "@/lib/status";
import type { AdVariant } from "@/components/ads/AdBanner";

const variantFor: Record<PlacementId, AdVariant> = { P1: "hero", P2: "featured", P3: "inline", P4: "inline" };
const IMG_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMG = 2 * 1024 * 1024;
type Errors = Record<string, string>;
type Files = { banner?: string; desktop?: string; mobile?: string };

const validDestination = (v: string) => /^https:\/\/[^\s.]+\.[^\s]{2,}$/i.test(v.trim()) || /^\/[^\s]*$/.test(v.trim());

/**
 * Create or edit an advertisement. Image fields only record the file NAME (nothing
 * is uploaded). Rules enforced here: valid https/internal URL, end date after start,
 * no ranking or guarantee wording, rejection needs a reason, and confirmed payment
 * needs a reference.
 */
export function AdForm({ ad }: { ad?: Ad }) {
  const [v, setV] = useState({
    name: ad?.name ?? "", advertiserId: ad?.advertiserId ?? "", headline: ad?.headline ?? "", description: ad?.description ?? "",
    destinationUrl: ad?.destinationUrl ?? "", placement: (ad?.placement ?? "") as PlacementId | "", targetCourse: ad?.targetCourse ?? "",
    targetState: ad?.targetState ?? "", targetCity: ad?.targetCity ?? "", startDate: ad?.startDate ?? "", endDate: ad?.endDate ?? "",
    packageId: ad?.packageId ?? "", price: ad ? String(ad.price) : "", paymentStatus: (ad?.paymentStatus ?? "UNPAID") as PaymentStatus,
    paymentReference: ad?.paymentReference ?? "", approvalStatus: (ad?.approvalStatus ?? "DRAFT") as ApprovalStatus,
    rejectionReason: ad?.rejectionReason ?? "", lifecycle: (ad?.lifecycle ?? "ACTIVE") as Lifecycle,
  });
  const [files, setFiles] = useState<Files>({ desktop: ad?.desktopImage ? "saved desktop banner" : undefined, mobile: ad?.mobileImage ? "saved mobile banner" : undefined });
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.value;
    setChecked(false);
    setV((s) => {
      const next = { ...s, [k]: value };
      if (k === "packageId") next.price = String(getPackage(value)?.price ?? "");
      return next;
    });
  };

  function pick(kind: keyof Files, list: FileList | null) {
    const f = list?.[0];
    if (!f) return;
    if (!IMG_TYPES.includes(f.type)) { setErrors((e) => ({ ...e, [kind]: "Choose a JPG, PNG or WebP image." })); return; }
    if (f.size > MAX_IMG) { setErrors((e) => ({ ...e, [kind]: "Image is larger than 2 MB." })); return; }
    setErrors((e) => { const { [kind]: _drop, ...rest } = e; return rest; });
    setFiles((s) => ({ ...s, [kind]: f.name }));
    setChecked(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: Errors = { ...Object.fromEntries(Object.entries(errors).filter(([k]) => ["banner", "desktop", "mobile"].includes(k))) };
    if (v.name.trim().length < 3) n.name = "Enter a campaign name.";
    if (!v.advertiserId) n.advertiserId = "Choose the advertiser.";
    if (!v.headline.trim()) n.headline = "Enter a headline.";
    else if (v.headline.length > 70) n.headline = `Keep the headline to 70 characters (it is ${v.headline.length}).`;
    if (!v.description.trim()) n.description = "Enter a short description.";
    else if (v.description.length > 160) n.description = `Keep the description to 160 characters (it is ${v.description.length}).`;
    if (forbiddenClaim.test(`${v.headline} ${v.description}`)) n.headline = n.headline ?? "Remove rankings, 'best', '100%' or guarantee wording. Ads must not make claims we cannot prove.";
    if (!validDestination(v.destinationUrl)) n.destinationUrl = "Use a full https:// address or a path starting with /.";
    if (!v.placement) n.placement = "Choose a placement.";
    if (!v.startDate) n.startDate = "Enter the start date.";
    if (!v.endDate) n.endDate = "Enter the end date.";
    else if (v.startDate && v.endDate <= v.startDate) n.endDate = "End date must be after the start date.";
    if (!v.packageId) n.packageId = "Choose a package.";
    const price = Number(v.price);
    if (v.price.trim() === "" || !Number.isFinite(price) || price < 0) n.price = "Enter the price in rupees (0 or more).";
    if (v.paymentStatus === "PAYMENT_CONFIRMED" && v.paymentReference.trim().length < 4) n.paymentReference = "Confirmed payment needs a bank or payment reference.";
    if (v.approvalStatus === "AD_REJECTED" && v.rejectionReason.trim().length < 10) n.rejectionReason = "Say why the ad was rejected (at least 10 characters).";
    if ((v.approvalStatus === "PENDING_APPROVAL" || v.approvalStatus === "APPROVED") && (!files.desktop || !files.mobile)) n.desktop = n.desktop ?? "A desktop and a mobile banner are needed before approval.";
    setErrors(n);
    setChecked(Object.keys(n).length === 0);
  }

  const text = (k: "name" | "headline" | "destinationUrl" | "targetCity" | "paymentReference" | "price", label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <Field id={`ad-${k}`} label={label} error={errors[k]} hint={hint}><TextInput id={`ad-${k}`} value={v[k]} onChange={set(k)} error={errors[k]} {...props} /></Field>
  );

  const fileField = (kind: keyof Files, label: string) => (
    <Field id={`ad-file-${kind}`} label={label} error={errors[kind]}>
      <div className="flex items-center gap-3">
        <input id={`ad-file-${kind}`} type="file" accept=".jpg,.jpeg,.png,.webp" className="peer sr-only" onChange={(e) => { pick(kind, e.target.files); e.target.value = ""; }} />
        <label htmlFor={`ad-file-${kind}`} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2 text-sm font-bold text-navy-900 hover:bg-navy-900 hover:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-saffron-500"><FileImage className="h-4 w-4" aria-hidden /> Choose image</label>
        {files[kind] && (
          <span className="flex min-w-0 items-center gap-1 text-sm text-navy-700"><span className="truncate">{files[kind]}</span><button type="button" aria-label={`Remove ${label}`} onClick={() => setFiles((s) => ({ ...s, [kind]: undefined }))} className="rounded-full p-2.5 hover:bg-danger-50"><X className="h-4 w-4" aria-hidden /></button></span>
        )}
      </div>
    </Field>
  );

  const creative = {
    headline: v.headline || "Your headline appears here",
    description: v.description || "A short description appears here.",
    destinationUrl: v.destinationUrl || "/",
    desktopImage: ad?.desktopImage, mobileImage: ad?.mobileImage,
    startDate: v.startDate || "2027-01-01", endDate: v.endDate || "2027-01-31",
  };
  const advertiserName = advertisers.find((a) => a.id === v.advertiserId)?.name;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_28rem]">
      <form onSubmit={submit} noValidate className="min-w-0 space-y-6">
        <Card>
          <h2 className="font-display text-xl text-navy-900">Campaign</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">{text("name", "Advertisement name")}</div>
            <Field id="ad-advertiserId" label="College / advertiser" error={errors.advertiserId}>
              <SelectInput id="ad-advertiserId" value={v.advertiserId} onChange={set("advertiserId")} error={errors.advertiserId}><option value="">Choose</option>{advertisers.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</SelectInput>
            </Field>
            <Field id="ad-placement" label="Placement" error={errors.placement}>
              <SelectInput id="ad-placement" value={v.placement} onChange={set("placement")} error={errors.placement}><option value="">Choose</option>{placements.map((p) => <option key={p.id} value={p.id}>{p.id} · {p.name}</option>)}</SelectInput>
            </Field>
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-xl text-navy-900">Creative</h2>
          <div className="mt-5 grid grid-cols-1 gap-5">
            {text("headline", "Headline", {}, `${v.headline.length}/70. No rankings, "best" or guarantees.`)}
            <Field id="ad-description" label="Description" error={errors.description} hint={`${v.description.length}/160`}><TextArea id="ad-description" rows={3} value={v.description} onChange={set("description")} error={errors.description} /></Field>
            {text("destinationUrl", "Destination URL", { placeholder: "https://… or /colleges/…" })}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">{fileField("banner", "Banner image")}{fileField("desktop", "Desktop banner")}{fileField("mobile", "Mobile banner")}</div>
            <p className="text-xs text-navy-500">JPG, PNG or WebP up to 2 MB. In this demo nothing is uploaded; the file name is only noted.</p>
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-xl text-navy-900">Targeting and schedule</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field id="ad-targetCourse" label="Target course"><SelectInput id="ad-targetCourse" value={v.targetCourse} onChange={set("targetCourse")}><option value="">Any course</option>{courses.map((c) => <option key={c.slug}>{c.name}</option>)}</SelectInput></Field>
            <Field id="ad-targetState" label="Target state"><SelectInput id="ad-targetState" value={v.targetState} onChange={set("targetState")}><option value="">Any state</option>{collegeStates.map((s) => <option key={s}>{s}</option>)}</SelectInput></Field>
            {text("targetCity", "Target city (optional)")}
            <div />
            <Field id="ad-startDate" label="Start date" error={errors.startDate}><TextInput id="ad-startDate" type="date" value={v.startDate} onChange={set("startDate")} error={errors.startDate} /></Field>
            <Field id="ad-endDate" label="End date" error={errors.endDate}><TextInput id="ad-endDate" type="date" value={v.endDate} onChange={set("endDate")} error={errors.endDate} /></Field>
          </div>
          <p className="mt-3 text-xs text-navy-500">An ad with no targeting shows to everyone. After its end date an ad becomes Expired automatically and disappears from the public site.</p>
        </Card>

        <Card>
          <h2 className="font-display text-xl text-navy-900">Package, payment and approval</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field id="ad-packageId" label="Package" error={errors.packageId}><SelectInput id="ad-packageId" value={v.packageId} onChange={set("packageId")} error={errors.packageId}><option value="">Choose</option>{adPackages.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</SelectInput></Field>
            {text("price", "Price (₹)", { inputMode: "numeric" }, "Filled from the package; you can change it")}
            <Field id="ad-paymentStatus" label="Payment status"><SelectInput id="ad-paymentStatus" value={v.paymentStatus} onChange={set("paymentStatus")}>{(["UNPAID", "INVOICED", "PAYMENT_PENDING", "PAYMENT_CONFIRMED"] as PaymentStatus[]).map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}</SelectInput></Field>
            {v.paymentStatus === "PAYMENT_CONFIRMED" ? text("paymentReference", "Payment reference") : <div />}
            <Field id="ad-approvalStatus" label="Approval status"><SelectInput id="ad-approvalStatus" value={v.approvalStatus} onChange={set("approvalStatus")}>{(["DRAFT", "PENDING_APPROVAL", "APPROVED", "AD_REJECTED"] as ApprovalStatus[]).map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}</SelectInput></Field>
            <Field id="ad-lifecycle" label="Run state" hint="Expired is set automatically from the end date"><SelectInput id="ad-lifecycle" value={v.lifecycle} onChange={set("lifecycle")}><option value="ACTIVE">Active</option><option value="PAUSED">Paused</option></SelectInput></Field>
            {v.approvalStatus === "AD_REJECTED" && <div className="sm:col-span-2"><Field id="ad-rejectionReason" label="Reason for rejection" error={errors.rejectionReason}><TextArea id="ad-rejectionReason" rows={2} value={v.rejectionReason} onChange={set("rejectionReason")} error={errors.rejectionReason} /></Field></div>}
          </div>
          <Alert variant="info" className="mt-5">An ad goes live only when it is Approved, Active and today falls between its start and end dates.</Alert>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit">{ad ? "Save changes (demo)" : "Create advertisement (demo)"}</Button>
          <Button href={ad ? `/admin/advertisements/${ad.id}` : "/admin/advertisements/all"} variant="ghost">Cancel</Button>
        </div>
        {checked && <Alert variant="demo" title="Nothing was saved">Everything is valid, but this demo does not store advertisements or upload images.</Alert>}
      </form>

      <aside className="min-w-0 xl:sticky xl:top-24 xl:self-start">
        <Card>
          <h2 className="font-display text-xl text-navy-900">Live preview</h2>
          <p className="mb-5 mt-1 text-sm text-navy-600">Updates as you type. Shows saved images only.</p>
          <PlacementPreview creative={creative} advertiser={advertiserName} variant={v.placement ? variantFor[v.placement] : "inline"} />
        </Card>
      </aside>
    </div>
  );
}
