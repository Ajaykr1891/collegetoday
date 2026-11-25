"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Timeline } from "@/components/ui/Timeline";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { TextArea } from "@/components/ui/Controls";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { DemoBadge } from "@/components/ui/Demo";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PlacementPreview } from "./PlacementPreview";
import { AdStatus, PaymentBadge, parseNow } from "./adShared";
import { ctr, getAdvertiser, getPackage, getPlacement, isLive, type Ad, type PlacementId } from "@/data/demo/ads";
import type { AdVariant } from "@/components/ads/AdBanner";
import { formatDate, formatInr } from "@/lib/format";

const variantFor: Record<PlacementId, AdVariant> = { P1: "hero", P2: "featured", P3: "inline", P4: "inline" };

/** Why an ad is, or is not, visible on the public site right now. */
function visibility(ad: Ad, now: Date): { live: boolean; reason: string } {
  if (ad.approvalStatus !== "APPROVED") return { live: false, reason: ad.approvalStatus === "AD_REJECTED" ? "It was rejected." : "It has not been approved yet." };
  if (ad.lifecycle === "PAUSED") return { live: false, reason: "It is paused." };
  if (now.getTime() > new Date(`${ad.endDate}T23:59:59+05:30`).getTime()) return { live: false, reason: "Its end date has passed, so it is Expired." };
  if (now.getTime() < new Date(`${ad.startDate}T00:00:00+05:30`).getTime()) return { live: false, reason: "Its start date has not arrived yet." };
  return { live: isLive(ad, now), reason: "Approved, active and inside its dates." };
}

export function AdDetail({ ad: base, nowIso }: { ad: Ad; nowIso: string }) {
  const now = parseNow(nowIso);
  const [ad, setAd] = useState<Ad>(base);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");

  const advertiser = getAdvertiser(ad.advertiserId);
  const pkg = getPackage(ad.packageId);
  const placement = getPlacement(ad.placement);
  const vis = visibility(ad, now);

  const history = [
    { title: "Campaign created", time: "Demo history", tone: "gray" as const },
    ...(ad.approvalStatus !== "DRAFT" ? [{ title: "Submitted for approval", time: "Demo history", tone: "navy" as const }] : []),
    ...(ad.approvalStatus === "APPROVED" ? [{ title: "Approved by an admin", time: "Demo history", tone: "green" as const }] : []),
    ...(ad.approvalStatus === "AD_REJECTED" ? [{ title: "Rejected", description: ad.rejectionReason, time: "Demo history", tone: "orange" as const }] : []),
  ];

  return (
    <>
      <PortalPageHeader
        title={ad.name}
        description={`${ad.id} · ${advertiser?.name} · ${placement?.name}`}
        actions={<><AdStatus ad={ad} now={now} /><Button href={`/admin/advertisements/${ad.id}/edit`} variant="ghost">Edit</Button></>}
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <div className="min-w-0 space-y-6">
          <Card>
            <h2 className="font-display text-xl text-navy-900">How it looks</h2>
            <div className="mt-5">
              <PlacementPreview creative={ad} advertiser={advertiser?.name} variant={variantFor[ad.placement]} />
            </div>
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">Details</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {[
                ["Headline", ad.headline], ["Description", ad.description], ["Destination", ad.destinationUrl],
                ["Schedule", `${formatDate(ad.startDate)} to ${formatDate(ad.endDate)}`],
                ["Target course", ad.targetCourse ?? "Any course"], ["Target state", ad.targetState ?? "Any state"], ["Target city", ad.targetCity ?? "Any city"],
                ["Package", `${pkg?.name} · ${formatInr(ad.price)} (placeholder price)`],
              ].map(([k, v]) => <div key={k}><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">{k}</dt><dd className="mt-1 break-words font-semibold text-navy-900">{v}</dd></div>)}
            </dl>
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">Approval history</h2>
            <div className="mt-6"><Timeline items={history} /></div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-xl text-navy-900">On the public site?</h2>
            <p className={`mt-3 flex items-start gap-2 text-sm font-bold ${vis.live ? "text-success-700" : "text-navy-800"}`}>
              {vis.live ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-navy-500" aria-hidden />}
              {vis.live ? "Yes, it is showing now." : "No, it is hidden."}
            </p>
            <p className="mt-1 text-sm text-navy-600">{vis.reason}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {ad.approvalStatus === "PENDING_APPROVAL" && <Button variant="secondary" onClick={() => { setAd({ ...ad, approvalStatus: "APPROVED" }); setNote("Approved"); }}>Approve</Button>}
              {ad.approvalStatus === "PENDING_APPROVAL" && <Button variant="ghost" onClick={() => { setRejecting(true); setErr(""); setReason(""); }}>Reject</Button>}
              {ad.approvalStatus === "APPROVED" && <Button variant="ghost" onClick={() => { setAd({ ...ad, lifecycle: ad.lifecycle === "ACTIVE" ? "PAUSED" : "ACTIVE" }); setNote(ad.lifecycle === "ACTIVE" ? "Paused" : "Resumed"); }}>{ad.lifecycle === "ACTIVE" ? "Pause" : "Resume"}</Button>}
            </div>
            {note && <Alert variant="demo" className="mt-4">{note} for this visit only. Nothing was saved.</Alert>}
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">Payment</h2>
            <p className="mt-3 flex items-center gap-2"><PaymentBadge ad={ad} /></p>
            {ad.paymentReference ? <p className="mt-2 text-sm text-navy-700">Reference: {ad.paymentReference} <DemoBadge /></p> : <p className="mt-2 text-sm text-navy-600">No payment has been confirmed.</p>}
            <Link href="/admin/advertisements/payments" className="mt-3 inline-block text-sm font-bold text-navy-900 hover:text-saffron-700">Payment tracking →</Link>
          </Card>

          <Card>
            <h2 className="font-display flex items-center gap-2 text-xl text-navy-900">Performance <DemoBadge /></h2>
            <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div><dt className="text-xs text-navy-500">Impressions</dt><dd className="font-display text-xl text-navy-900">{ad.impressions.toLocaleString("en-IN")}</dd></div>
              <div><dt className="text-xs text-navy-500">Clicks</dt><dd className="font-display text-xl text-navy-900">{ad.clicks.toLocaleString("en-IN")}</dd></div>
              <div><dt className="text-xs text-navy-500">CTR</dt><dd className="font-display text-xl text-navy-900">{ad.impressions ? `${ctr(ad.clicks, ad.impressions).toFixed(2)}%` : "-"}</dd></div>
            </dl>
            <Badge tone="gray">Sample numbers</Badge>
          </Card>
        </div>
      </div>

      <Modal open={rejecting} onClose={() => setRejecting(false)} title="Reject advertisement" footer={<><Button variant="ghost" onClick={() => setRejecting(false)}>Cancel</Button><Button onClick={() => { if (reason.trim().length < 10) { setErr("Say why (at least 10 characters)."); return; } setAd({ ...ad, approvalStatus: "AD_REJECTED", rejectionReason: reason.trim() }); setNote("Rejected"); setRejecting(false); }}>Reject (demo)</Button></>}>
        <Field id="det-rej" label="Reason shown to the advertiser" error={err}><TextArea id="det-rej" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} error={err} /></Field>
      </Modal>
    </>
  );
}
