"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Toggle } from "@/components/ui/Toggle";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { AdStatus, parseNow } from "./adShared";
import Link from "next/link";
import { ads, isLive, placements as seed } from "@/data/demo/ads";

export function PlacementsAdmin({ nowIso }: { nowIso: string }) {
  const now = parseNow(nowIso);
  const [enabled, setEnabled] = useState<Record<string, boolean>>(Object.fromEntries(seed.map((p) => [p.id, p.enabled])));

  return (
    <div className="space-y-6">
      <Alert variant="info" title="Rules for every placement">Each ad carries a visible Sponsored label, sits in its own block (never inside the organic college lists), and needs admin approval. Expired ads never appear.</Alert>
      <div className="grid gap-6 lg:grid-cols-2">
        {seed.map((p) => {
          const mine = ads.filter((a) => a.placement === p.id);
          const live = mine.filter((a) => isLive(a, now));
          return (
            <Card key={p.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-saffron-700">{p.id}</p>
                  <h2 className="font-display mt-1 text-xl text-navy-900">{p.name}</h2>
                </div>
                <Badge tone={enabled[p.id] ? "green" : "gray"}>{enabled[p.id] ? "Enabled" : "Disabled"}</Badge>
              </div>
              <p className="mt-2 text-sm text-navy-700">{p.where}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div><dt className="text-xs font-bold uppercase text-navy-500">Max ads</dt><dd className="font-semibold text-navy-900">{p.maxAds}</dd></div>
                <div><dt className="text-xs font-bold uppercase text-navy-500">Display</dt><dd className="font-semibold text-navy-900">{p.rotation}</dd></div>
                <div><dt className="text-xs font-bold uppercase text-navy-500">Desktop</dt><dd className="font-semibold text-navy-900">{p.desktopSize}</dd></div>
                <div><dt className="text-xs font-bold uppercase text-navy-500">Phone</dt><dd className="font-semibold text-navy-900">{p.mobileSize}</dd></div>
              </dl>
              <div className="mt-2 divide-y divide-navy-100"><Toggle label={`Show ${p.id} on the website`} checked={enabled[p.id]} onChange={(val) => setEnabled((s) => ({ ...s, [p.id]: val }))} description="A disabled placement shows nothing, even if ads are approved." /></div>
              <div className="mt-4">
                <p className="flex items-center gap-2 text-sm font-bold text-navy-900">Scheduled ads ({mine.length}) · live now: {live.length} <DemoBadge /></p>
                <ul className="mt-2 space-y-2">
                  {mine.map((a) => (
                    <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-navy-50 px-3 py-2 text-sm">
                      <Link href={`/admin/advertisements/${a.id}`} className="font-semibold text-navy-900 hover:underline">{a.name}</Link>
                      <AdStatus ad={a} now={now} />
                    </li>
                  ))}
                  {mine.length === 0 && <li className="text-sm text-navy-500">No ads scheduled.</li>}
                </ul>
              </div>
            </Card>
          );
        })}
      </div>
      <p className="text-xs text-navy-500">The enabled switches change this page only until you refresh.</p>
    </div>
  );
}
