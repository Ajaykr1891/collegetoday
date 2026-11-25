"use client";

import Link from "next/link";
import { Award, Banknote, CalendarClock, FileText, PhoneCall, Sparkles, UserPlus, Users, Wallet } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { BarChart, DonutChart } from "@/components/ui/Charts";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBadge } from "@/components/ui/Demo";
import { PriorityBadge } from "./PriorityBadge";
import { commissions, reportData } from "@/data/demo/admin";
import { demoLeads, type DemoLead } from "@/data/demo/leads";
import { formatDate, formatInr } from "@/lib/format";

// Headline numbers are DEMO and match the funnel in reportData.
const funnel = Object.fromEntries(reportData.funnel.map((f) => [f.label, f.value]));
const expected = commissions.reduce((s, c) => s + c.expected, 0);
const received = commissions.reduce((s, c) => s + c.received, 0);

const recentColumns: Column<DemoLead>[] = [
  { key: "name", header: "Student", sortValue: (r) => r.name, cell: (r) => <Link href={`/admin/leads/${r.id}`} className="font-bold text-navy-900 hover:underline">{r.name}</Link> },
  { key: "course", header: "Course", sortValue: (r) => r.course, cell: (r) => r.course },
  { key: "source", header: "Source", cell: (r) => r.source },
  { key: "status", header: "Status", sortValue: (r) => r.status, cell: (r) => <StatusBadge status={r.status} /> },
];

export function AdminDashboard() {
  const upcoming = [...demoLeads].filter((l) => l.status !== "LOST" && l.status !== "NOT_INTERESTED" && l.status !== "ADMITTED").sort((a, b) => a.followUp.localeCompare(b.followUp)).slice(0, 5);

  return (
    <div className="space-y-8">
      <section aria-labelledby="kpi-title">
        <h2 id="kpi-title" className="sr-only">Key numbers</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total leads" value={128} icon={Users} demo />
          <StatCard label="New leads" value={funnel.New - funnel.Contacted + 8} icon={UserPlus} demo />
          <StatCard label="Contacted" value={funnel.Contacted - funnel.Interested} icon={PhoneCall} demo />
          <StatCard label="Interested" value={funnel.Interested - funnel.Counselling} icon={Sparkles} demo />
          <StatCard label="Applications" value={funnel.Application} icon={FileText} demo />
          <StatCard label="Admissions" value={funnel.Admitted} icon={Award} demo />
          <StatCard label="Expected commission" value={formatInr(expected)} icon={Wallet} hint="Expected, not received" demo />
          <StatCard label="Received commission (Demo)" value={formatInr(received)} icon={Banknote} hint="Only counts recorded payments" demo />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Leads per month <DemoBadge /></p>
          <BarChart ariaLabel="Demo leads per month" data={reportData.leadsByMonth} />
        </Card>
        <Card>
          <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Where leads stand <DemoBadge /></p>
          <DonutChart
            ariaLabel="Demo leads by stage"
            centerValue="128"
            centerLabel="total (demo)"
            segments={[
              { label: "New", value: 40, swatch: "blue" },
              { label: "In progress", value: 52, swatch: "orange" },
              { label: "Admitted", value: 9, swatch: "green" },
              { label: "Closed", value: 27, swatch: "soft" },
            ]}
          />
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <section aria-labelledby="recent-title" className="min-w-0">
          <div className="mb-4 flex items-center justify-between">
            <h2 id="recent-title" className="font-display text-xl text-navy-900">Recent enquiries <DemoBadge /></h2>
            <Link href="/admin/leads" className="text-sm font-bold text-navy-900 hover:text-saffron-700">All leads →</Link>
          </div>
          <DataTable columns={recentColumns} rows={demoLeads.slice(0, 6)} rowKey={(r) => r.id} caption="Recent enquiries (demo)" pageSize={6} />
        </section>

        <div className="space-y-6">
          <Card>
            <h2 className="font-display flex items-center gap-2 text-xl text-navy-900"><CalendarClock className="h-5 w-5 text-saffron-500" aria-hidden /> Upcoming follow-ups</h2>
            <ul className="mt-4 divide-y divide-navy-100">
              {upcoming.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="min-w-0"><Link href={`/admin/leads/${l.id}`} className="block truncate font-bold text-navy-900 hover:underline">{l.name}</Link><span className="text-xs text-navy-500">{formatDate(l.followUp)} · {l.counsellor}</span></span>
                  <PriorityBadge priority={l.priority} />
                </li>
              ))}
            </ul>
            <Link href="/admin/follow-ups" className="mt-3 inline-block text-sm font-bold text-navy-900 hover:text-saffron-700">Open calendar →</Link>
          </Card>

          <Card>
            <h2 className="font-display text-xl text-navy-900">Counsellor performance <DemoBadge /></h2>
            <ul className="mt-4 space-y-4">
              {reportData.counsellorPerformance.map((c) => (
                <li key={c.name} className="text-sm">
                  <div className="flex justify-between font-bold text-navy-900"><span>{c.name}</span><span>{c.admissions} admissions</span></div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy-100"><div className="h-full rounded-full bg-navy-500" style={{ width: `${(c.contacted / c.leads) * 100}%` }} /></div>
                  <p className="mt-1 text-xs text-navy-500">{c.contacted} of {c.leads} leads contacted</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
