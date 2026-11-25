"use client";

import { useMemo, useState } from "react";
import { Eye, Megaphone, MousePointerClick, Percent, Printer, Radio } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { StatCard } from "@/components/ui/StatCard";
import { BarChart, DonutChart } from "@/components/ui/Charts";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { SelectInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { AdStatus, PaymentBadge, parseNow } from "./adShared";
import { ads, advertisers, ctr, effectiveStatus, getAdvertiser, placements, type Ad } from "@/data/demo/ads";
import { formatDate, formatInr } from "@/lib/format";

const fmtK = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

export function AdAnalytics({ nowIso }: { nowIso: string }) {
  const now = parseNow(nowIso);
  const [placement, setPlacement] = useState("");
  const [advertiserId, setAdvertiserId] = useState(advertisers[0].id);

  const list = useMemo(() => ads.filter((a) => !placement || a.placement === placement), [placement]);
  const impressions = list.reduce((s, a) => s + a.impressions, 0);
  const clicks = list.reduce((s, a) => s + a.clicks, 0);
  const active = list.filter((a) => effectiveStatus(a, now) === "ACTIVE").length;

  const columns: Column<Ad>[] = [
    { key: "name", header: "Campaign", sortValue: (r) => r.name, cell: (r) => <span className="font-bold text-navy-900">{r.name}</span> },
    { key: "placement", header: "Placement", sortValue: (r) => r.placement, cell: (r) => r.placement },
    { key: "status", header: "Status", cell: (r) => <AdStatus ad={r} now={now} /> },
    { key: "imp", header: "Impressions", sortValue: (r) => r.impressions, cell: (r) => r.impressions.toLocaleString("en-IN") },
    { key: "clk", header: "Clicks", sortValue: (r) => r.clicks, cell: (r) => r.clicks.toLocaleString("en-IN") },
    { key: "ctr", header: "CTR", sortValue: (r) => ctr(r.clicks, r.impressions), cell: (r) => (r.impressions ? `${ctr(r.clicks, r.impressions).toFixed(2)}%` : "-") },
  ];

  const mine = ads.filter((a) => a.advertiserId === advertiserId && a.approvalStatus !== "DRAFT");
  const advertiser = getAdvertiser(advertiserId);
  const mImp = mine.reduce((s, a) => s + a.impressions, 0);
  const mClk = mine.reduce((s, a) => s + a.clicks, 0);

  const overview = (
    <div className="space-y-6">
      <div className="max-w-xs"><SelectInput aria-label="Filter by placement" value={placement} onChange={(e) => setPlacement(e.target.value)}><option value="">All placements</option>{placements.map((p) => <option key={p.id} value={p.id}>{p.id} · {p.name}</option>)}</SelectInput></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Total advertisements" value={list.length} icon={Megaphone} demo />
        <StatCard label="Active campaigns" value={active} icon={Radio} demo />
        <StatCard label="Total impressions" value={impressions.toLocaleString("en-IN")} icon={Eye} demo />
        <StatCard label="Total clicks" value={clicks.toLocaleString("en-IN")} icon={MousePointerClick} demo />
        <StatCard label="Click-through rate" value={`${ctr(clicks, impressions).toFixed(2)}%`} icon={Percent} demo />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Clicks by campaign <DemoBadge /></p>
          <BarChart ariaLabel="Demo clicks by campaign" data={list.filter((a) => a.clicks > 0).slice(0, 7).map((a) => ({ label: a.id.replace("AD-", "#"), value: a.clicks }))} />
        </Card>
        <Card>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Impressions by placement <DemoBadge /></p>
          <DonutChart ariaLabel="Demo impressions by placement" centerValue={fmtK(ads.reduce((s, a) => s + a.impressions, 0))} centerLabel="all (demo)" segments={placements.map((p, i) => ({ label: `${p.id} ${p.name.split(" ")[0]}`, value: ads.filter((a) => a.placement === p.id).reduce((s, a) => s + a.impressions, 0), swatch: (["blue", "orange", "navy", "soft"] as const)[i] }))} />
        </Card>
      </div>
      <section aria-labelledby="perf-title">
        <h2 id="perf-title" className="font-display mb-4 text-xl text-navy-900">Campaign performance <DemoBadge /></h2>
        <DataTable columns={columns} rows={list} rowKey={(r) => r.id} caption="Campaign performance (demo)" pageSize={8} />
      </section>
    </div>
  );

  const report = (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-xs"><SelectInput aria-label="Choose advertiser" value={advertiserId} onChange={(e) => setAdvertiserId(e.target.value)}>{advertisers.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</SelectInput></div>
        <Button variant="ghost" onClick={() => window.print()}><Printer className="h-4 w-4" aria-hidden /> Print report</Button>
      </div>
      <Card>
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-saffron-700">Advertiser campaign report <DemoBadge /></p>
        <h2 className="font-display mt-2 text-2xl text-navy-900">{advertiser?.name}</h2>
        <p className="text-sm text-navy-600">Prepared for {advertiser?.contactName}. All figures are sample numbers.</p>
        <dl className="mt-5 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
          {[["Campaigns", String(mine.length)], ["Impressions", mImp.toLocaleString("en-IN")], ["Clicks", mClk.toLocaleString("en-IN")], ["CTR", `${ctr(mClk, mImp).toFixed(2)}%`]].map(([k, val]) => <div key={k} className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">{k}</dt><dd className="font-display text-2xl text-navy-900">{val}</dd></div>)}
        </dl>
        <ul className="mt-6 divide-y divide-navy-100">
          {mine.map((a) => (
            <li key={a.id} className="grid gap-2 py-4 text-sm sm:grid-cols-[1fr_auto_auto] sm:items-center">
              <span><span className="font-bold text-navy-900">{a.name}</span><span className="block text-xs text-navy-500">{a.placement} · {formatDate(a.startDate)} to {formatDate(a.endDate)} · {formatInr(a.price)}</span></span>
              <span className="flex flex-wrap gap-2"><AdStatus ad={a} now={now} /><PaymentBadge ad={a} /></span>
              <span className="text-navy-700">{a.impressions.toLocaleString("en-IN")} views · {a.clicks.toLocaleString("en-IN")} clicks</span>
            </li>
          ))}
          {mine.length === 0 && <li className="py-4 text-sm text-navy-600">No campaigns for this advertiser.</li>}
        </ul>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <Alert variant="demo" title="Demo analytics">Impressions and clicks are invented. Real tracking is a later phase and will count totals only, with no student data.</Alert>
      <Tabs label="Analytics views" items={[{ id: "overview", label: "Overview", content: overview }, { id: "report", label: "Advertiser report", content: report }]} />
    </div>
  );
}
