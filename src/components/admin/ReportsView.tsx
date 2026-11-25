"use client";

import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { BarChart, DonutChart } from "@/components/ui/Charts";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DemoBadge } from "@/components/ui/Demo";
import { Alert } from "@/components/ui/Alert";
import { commissions, reportData } from "@/data/demo/admin";
import { formatInr } from "@/lib/format";

type Perf = (typeof reportData.counsellorPerformance)[number];
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "-");

const perfColumns: Column<Perf>[] = [
  { key: "name", header: "Counsellor", sortValue: (r) => r.name, cell: (r) => <span className="font-bold text-navy-900">{r.name}</span> },
  { key: "leads", header: "Leads", sortValue: (r) => r.leads, cell: (r) => r.leads },
  { key: "contacted", header: "Contacted", sortValue: (r) => r.contacted, cell: (r) => `${r.contacted} (${pct(r.contacted, r.leads)})` },
  { key: "apps", header: "Applications", sortValue: (r) => r.applications, cell: (r) => r.applications },
  { key: "adm", header: "Admissions", sortValue: (r) => r.admissions, cell: (r) => `${r.admissions} (${pct(r.admissions, r.leads)})` },
];

const Panel = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Card>
    <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">{title} <DemoBadge /></p>
    {children}
  </Card>
);

export function ReportsView() {
  const expected = commissions.reduce((s, c) => s + c.expected, 0);
  const received = commissions.reduce((s, c) => s + c.received, 0);
  const sourceSwatches = ["blue", "orange", "navy", "soft"] as const;

  return (
    <div className="space-y-6">
      <Alert variant="demo" title="Demo numbers">All figures and charts here are invented to show the layout. Real reports will use real records.</Alert>
      <Tabs
        label="Report sections"
        items={[
          {
            id: "leads", label: "Leads",
            content: (
              <div className="space-y-6">
                <div className="grid gap-6 lg:grid-cols-2">
                  <Panel title="Leads per month"><BarChart ariaLabel="Demo leads per month" data={reportData.leadsByMonth} /></Panel>
                  <Panel title="Leads by source"><DonutChart ariaLabel="Demo leads by source" centerValue="128" centerLabel="total (demo)" segments={reportData.bySource.map((s, i) => ({ label: s.label, value: s.value, swatch: sourceSwatches[i] }))} /></Panel>
                </div>
                <Panel title="Counsellor performance"><DataTable columns={perfColumns} rows={reportData.counsellorPerformance} rowKey={(r) => r.name} caption="Counsellor performance (demo)" pageSize={5} /></Panel>
              </div>
            ),
          },
          {
            id: "funnel", label: "Admissions funnel",
            content: <Panel title="Leads at each stage"><BarChart ariaLabel="Demo admissions funnel" data={reportData.funnel} swatch="navy" /></Panel>,
          },
          {
            id: "money", label: "Commission",
            content: (
              <Panel title="Expected and received">
                <BarChart ariaLabel="Demo expected and received commission" format={formatInr} swatch="orange" data={[{ label: "Expected", value: expected }, { label: "Received", value: received }, { label: "Still due", value: expected - received }]} />
                <p className="mt-3 text-sm text-navy-600">Received counts only payments recorded with a date and reference.</p>
              </Panel>
            ),
          },
        ]}
      />
    </div>
  );
}
