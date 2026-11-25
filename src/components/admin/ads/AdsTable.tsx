"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, SearchX } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu, type MenuItem } from "@/components/ui/DropdownMenu";
import { SearchInput, SelectInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";
import { AdStatus, PaymentBadge, parseNow } from "./adShared";
import { adPackages, ads as seed, advertisers, ctr, effectiveStatus, getAdvertiser, getPackage, placements, type Ad } from "@/data/demo/ads";
import { statusMap } from "@/lib/status";
import { formatDate, formatInr } from "@/lib/format";

const statusOptions = ["ACTIVE", "SCHEDULED", "PAUSED", "EXPIRED", "PENDING_APPROVAL", "DRAFT", "AD_REJECTED"] as const;

export function AdsTable({ nowIso }: { nowIso: string }) {
  const now = parseNow(nowIso);
  const [rows, setRows] = useState<Ad[]>(seed);
  const [q, setQ] = useState("");
  const [f, setF] = useState({ placement: "", status: "", advertiser: "", pkg: "" });
  const [note, setNote] = useState("");

  const shown = useMemo(() => {
    const query = q.trim().toLowerCase();
    return rows.filter((a) => (!query || `${a.name} ${a.id} ${a.headline}`.toLowerCase().includes(query)) && (!f.placement || a.placement === f.placement) && (!f.status || effectiveStatus(a, now) === f.status) && (!f.advertiser || a.advertiserId === f.advertiser) && (!f.pkg || a.packageId === f.pkg));
  }, [rows, q, f, nowIso]);

  const edit = (id: string, patch: Partial<Ad>, message: string) => { setRows((r) => r.map((a) => (a.id === id ? { ...a, ...patch } : a))); setNote(message); };

  const columns: Column<Ad>[] = [
    { key: "name", header: "Advertisement", sortValue: (r) => r.name, cell: (r) => <span><Link href={`/admin/advertisements/${r.id}`} className="font-bold text-navy-900 hover:underline">{r.name}</Link><span className="block text-xs text-navy-500">{r.id}</span></span> },
    { key: "adv", header: "Advertiser", sortValue: (r) => getAdvertiser(r.advertiserId)?.name ?? "", cell: (r) => getAdvertiser(r.advertiserId)?.name },
    { key: "placement", header: "Placement", sortValue: (r) => r.placement, cell: (r) => r.placement },
    { key: "dates", header: "Runs", sortValue: (r) => r.startDate, cell: (r) => <span className="text-xs">{formatDate(r.startDate)} to {formatDate(r.endDate)}</span> },
    { key: "pkg", header: "Package", sortValue: (r) => r.price, cell: (r) => <span>{getPackage(r.packageId)?.name}<span className="block text-xs text-navy-500">{formatInr(r.price)}</span></span> },
    { key: "pay", header: "Payment", cell: (r) => <PaymentBadge ad={r} /> },
    { key: "status", header: "Status", sortValue: (r) => effectiveStatus(r, now), cell: (r) => <AdStatus ad={r} now={now} /> },
    { key: "ctr", header: "CTR (Demo)", sortValue: (r) => ctr(r.clicks, r.impressions), cell: (r) => (r.impressions ? `${ctr(r.clicks, r.impressions).toFixed(2)}%` : "-") },
    {
      key: "actions", header: "", className: "text-right",
      cell: (r) => {
        const items: MenuItem[] = [{ label: "View details", href: `/admin/advertisements/${r.id}` }, { label: "Edit", href: `/admin/advertisements/${r.id}/edit` }];
        if (r.approvalStatus === "PENDING_APPROVAL") items.push({ label: "Approve", onSelect: () => edit(r.id, { approvalStatus: "APPROVED" }, `${r.id} approved`) });
        if (r.approvalStatus === "APPROVED") items.push(r.lifecycle === "ACTIVE" ? { label: "Pause", onSelect: () => edit(r.id, { lifecycle: "PAUSED" }, `${r.id} paused`) } : { label: "Resume", onSelect: () => edit(r.id, { lifecycle: "ACTIVE" }, `${r.id} resumed`) });
        return <DropdownMenu label={`Actions for ${r.id}`} items={items} />;
      },
    },
  ];

  const sel = (label: string, k: keyof typeof f, options: Array<[string, string]>) => (
    <SelectInput aria-label={label} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}>
      <option value="">{label}: all</option>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </SelectInput>
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Sample campaigns <DemoBadge /></p>
        <Button href="/admin/advertisements/new"><Plus className="h-4 w-4" aria-hidden /> Create advertisement</Button>
      </div>
      <div className="rounded-3xl bg-white p-4 shadow-card">
        <SearchInput aria-label="Search advertisements" placeholder="Search by name, ID or headline" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {sel("Placement", "placement", placements.map((p) => [p.id, `${p.id} · ${p.name}`]))}
          {sel("Status", "status", statusOptions.map((s) => [s, statusMap[s].label]))}
          {sel("Advertiser", "advertiser", advertisers.map((a) => [a.id, a.name]))}
          {sel("Package", "pkg", adPackages.map((p) => [p.id, p.name]))}
        </div>
      </div>
      <p className="mt-5 text-sm text-navy-500" aria-live="polite">{shown.length} of {rows.length} advertisements</p>
      <div className="mt-3">
        <DataTable columns={columns} rows={shown} rowKey={(r) => r.id} caption="Advertisements (demo)" pageSize={8} empty={<EmptyState icon={SearchX} title="No advertisements match" description="Try removing a filter." />} />
      </div>
      {note && <div className="mt-4"><Alert variant="demo" title="Demo only">{note} for this visit only. Nothing was saved.</Alert></div>}
    </div>
  );
}
