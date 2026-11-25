"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Megaphone, MousePointerClick, Percent, Radio } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { BarChart } from "@/components/ui/Charts";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { TextArea } from "@/components/ui/Controls";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { AdStatus, parseNow } from "./adShared";
import { ads as seed, ctr, effectiveStatus, getAdvertiser, type Ad } from "@/data/demo/ads";
import { formatDate } from "@/lib/format";

export function AdsDashboard({ nowIso }: { nowIso: string }) {
  const now = parseNow(nowIso);
  const [rows, setRows] = useState<Ad[]>(seed);
  const [rejecting, setRejecting] = useState<Ad | null>(null);
  const [reason, setReason] = useState("");
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");

  const active = rows.filter((a) => effectiveStatus(a, now) === "ACTIVE").length;
  const impressions = rows.reduce((s, a) => s + a.impressions, 0);
  const clicks = rows.reduce((s, a) => s + a.clicks, 0);
  const pending = rows.filter((a) => a.approvalStatus === "PENDING_APPROVAL");
  const soon = rows.filter((a) => effectiveStatus(a, now) === "ACTIVE" && new Date(`${a.endDate}T23:59:59+05:30`).getTime() - now.getTime() < 45 * 86400000).sort((a, b) => a.endDate.localeCompare(b.endDate));
  const top = [...rows].filter((a) => a.impressions > 0).sort((a, b) => b.impressions - a.impressions).slice(0, 6);

  return (
    <div className="space-y-8">
      <p className="flex items-center gap-2 text-sm text-navy-600">All figures are sample numbers <DemoBadge /></p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total advertisements" value={rows.length} icon={Megaphone} demo />
        <StatCard label="Active campaigns" value={active} icon={Radio} hint="Live on the site today" demo />
        <StatCard label="Impressions" value={impressions.toLocaleString("en-IN")} icon={Eye} demo />
        <StatCard label="Clicks" value={clicks.toLocaleString("en-IN")} icon={MousePointerClick} demo />
        <StatCard label="Click-through rate" value={`${ctr(clicks, impressions).toFixed(2)}%`} icon={Percent} hint="Clicks ÷ impressions" demo />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_26rem]">
        <Card>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Impressions by campaign <DemoBadge /></p>
          <BarChart ariaLabel="Demo impressions by campaign" data={top.map((a) => ({ label: a.id.replace("AD-", "#"), value: a.impressions }))} format={(n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n))} />
          <p className="mt-2 text-xs text-navy-500">{top.map((a) => `${a.id.replace("AD-", "#")} = ${a.name}`).join(" · ")}</p>
        </Card>

        <Card>
          <h2 className="font-display text-xl text-navy-900">Waiting for approval ({pending.length})</h2>
          {pending.length === 0 ? <p className="mt-3 text-sm text-navy-600">Nothing waiting.</p> : (
            <ul className="mt-4 space-y-4">
              {pending.map((a) => (
                <li key={a.id} className="rounded-2xl bg-navy-50 p-4 text-sm">
                  <Link href={`/admin/advertisements/${a.id}`} className="font-bold text-navy-900 hover:underline">{a.name}</Link>
                  <p className="text-xs text-navy-600">{getAdvertiser(a.advertiserId)?.name} · {a.placement}</p>
                  <div className="mt-3 flex gap-2">
                    <Button variant="secondary" onClick={() => { setRows((r) => r.map((x) => (x.id === a.id ? { ...x, approvalStatus: "APPROVED" } : x))); setNote(`${a.id} approved for this visit only.`); }}>Approve</Button>
                    <Button variant="ghost" onClick={() => { setRejecting(a); setReason(""); setErr(""); }}>Reject</Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Ending within 45 days</h2>
        {soon.length === 0 ? <p className="mt-3 text-sm text-navy-600">No active campaigns end soon.</p> : (
          <ul className="mt-4 divide-y divide-navy-100">
            {soon.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <span><Link href={`/admin/advertisements/${a.id}`} className="font-bold text-navy-900 hover:underline">{a.name}</Link> <span className="text-navy-500">· ends {formatDate(a.endDate)}</span></span>
                <AdStatus ad={a} now={now} />
              </li>
            ))}
          </ul>
        )}
      </Card>

      {note && <Alert variant="demo" title="Demo only">{note} Nothing was saved.</Alert>}

      <Modal
        open={rejecting !== null}
        onClose={() => setRejecting(null)}
        title="Reject advertisement"
        description={rejecting ? rejecting.name : undefined}
        footer={<><Button variant="ghost" onClick={() => setRejecting(null)}>Cancel</Button><Button onClick={() => { if (reason.trim().length < 10) { setErr("Say why (at least 10 characters)."); return; } if (rejecting) { setRows((r) => r.map((x) => (x.id === rejecting.id ? { ...x, approvalStatus: "AD_REJECTED", rejectionReason: reason.trim() } : x))); setNote(`${rejecting.id} rejected for this visit only.`); } setRejecting(null); }}>Reject (demo)</Button></>}
      >
        <Field id="rej-reason" label="Reason shown to the advertiser" error={err}><TextArea id="rej-reason" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} error={err} /></Field>
      </Modal>
    </div>
  );
}
