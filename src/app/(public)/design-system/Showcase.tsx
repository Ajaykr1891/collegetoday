"use client";

import { useState } from "react";
import { CalendarCheck, FileSearch, Users, Wallet } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge, DemoNotice } from "@/components/ui/Demo";
import { StatCard } from "@/components/ui/StatCard";
import { Tabs } from "@/components/ui/Tabs";
import { Accordion } from "@/components/ui/Accordion";
import { Modal } from "@/components/ui/Modal";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { Field } from "@/components/ui/Field";
import { Checkbox, SearchInput, SelectInput, TextArea, TextInput } from "@/components/ui/Controls";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { BarChart, DonutChart } from "@/components/ui/Charts";
import { Timeline } from "@/components/ui/Timeline";
import { Stepper } from "@/components/ui/Stepper";
import { EmptyState } from "@/components/ui/EmptyState";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { demoLeads, type DemoLead } from "@/data/demo/leads";
import { statusMap, type StatusKey } from "@/lib/status";
import { formatDate } from "@/lib/format";

function Block({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-navy-100 py-10 first:border-t-0 first:pt-0">
      <h2 className="font-display text-2xl text-navy-900">{title}</h2>
      {note && <p className="mt-1 max-w-2xl text-sm text-navy-600">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

const swatches = [
  ["Navy Blue", "#102B5C", "bg-navy-900 text-white"],
  ["Royal Blue", "#246BCE", "bg-navy-500 text-white"],
  ["Orange", "#FF8A24", "bg-saffron-500 text-navy-950"],
  ["Off-white", "#F5F8FC", "bg-navy-50 text-navy-900 border border-navy-100"],
  ["Soft blue", "#DCE8F7", "bg-navy-100 text-navy-900"],
  ["White", "#FFFFFF", "bg-white text-navy-900 border border-navy-100"],
];

const leadColumns: Column<DemoLead>[] = [
  { key: "name", header: "Student", cell: (r) => <span className="font-bold text-navy-900">{r.name}</span>, sortValue: (r) => r.name },
  { key: "course", header: "Course", cell: (r) => r.course, sortValue: (r) => r.course },
  { key: "city", header: "City", cell: (r) => `${r.city}, ${r.state}`, sortValue: (r) => r.city },
  { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} />, sortValue: (r) => r.status },
  { key: "followUp", header: "Follow-up", cell: (r) => formatDate(r.followUp), sortValue: (r) => r.followUp },
  {
    key: "actions",
    header: "Actions",
    className: "text-right",
    cell: (r) => (
      <DropdownMenu
        label={`Actions for ${r.name}`}
        items={[
          { label: "View lead (demo)", href: "/design-system" },
          { label: "Mark as contacted (demo)", onSelect: () => undefined },
          { label: "Delete (demo)", onSelect: () => undefined, danger: true },
        ]}
      />
    ),
  },
];

export function Showcase() {
  const [modalOpen, setModalOpen] = useState(false);
  const [filter, setFilter] = useState<StatusKey | "ALL">("ALL");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState({ email: "", message: "", agree: false });
  const [errors, setErrors] = useState<Partial<Record<"email" | "message" | "agree", string>>>({});
  const [formNote, setFormNote] = useState("");

  const rows = demoLeads.filter(
    (l) => (filter === "ALL" || l.status === filter) && (!query || `${l.name} ${l.course} ${l.city}`.toLowerCase().includes(query.toLowerCase())),
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    if (!form.agree) next.agree = "Please tick the box to continue.";
    setErrors(next);
    setFormNote(Object.keys(next).length ? "" : "Validation passed. This is a demo form: nothing was sent or saved.");
  }

  return (
    <Section>
      <Block title="Colours" note="Defined once in globals.css. Use tokens, never raw hex values.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map(([name, hex, cls]) => (
            <div key={name} className={`rounded-2xl p-4 ${cls}`}>
              <p className="text-sm font-bold">{name}</p>
              <p className="text-xs">{hex}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typography">
        <p className="font-display text-5xl text-navy-900">Heading 1 - Manrope</p>
        <p className="font-display mt-3 text-3xl text-navy-900">Heading 2 - Your Dream College, Our Guidance!</p>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-navy-800">Body text uses Plus Jakarta Sans at 16px or larger, with comfortable line spacing for students and parents reading on phones.</p>
      </Block>

      <Block title="Buttons" note="One orange primary button per view. Navy text on orange keeps contrast readable.">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="whatsapp">WhatsApp</Button>
          <Button disabled>Disabled</Button>
          <span className="rounded-2xl bg-navy-900 p-3"><Button variant="outline">Outline (on navy)</Button></span>
        </div>
      </Block>

      <Block title="Badges and statuses" note="StatusBadge decides colour from one shared map. On demo screens pass demo so money statuses read '(Demo)'.">
        <div className="flex flex-wrap gap-2">
          <Badge tone="navy">Navy</Badge><Badge tone="blue">Blue</Badge><Badge tone="orange">Orange</Badge>
          <Badge tone="green">Green</Badge><Badge tone="red">Red</Badge><Badge tone="gray">Gray</Badge><DemoBadge />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(statusMap) as StatusKey[]).map((s) => <StatusBadge key={s} status={s} />)}
        </div>
        <p className="mt-4 text-sm text-navy-700">Commission example: <StatusBadge status="RECEIVED" demo /> <StatusBadge status="INVOICED" demo /></p>
      </Block>

      <Block title="Alerts and demo notice">
        <div className="grid gap-3 md:grid-cols-2">
          <Alert variant="info" title="Information">General helpful message.</Alert>
          <Alert variant="success" title="Success">Used only after something truly succeeded.</Alert>
          <Alert variant="warning" title="Warning">Something needs attention.</Alert>
          <Alert variant="danger" title="Error">Something went wrong.</Alert>
        </div>
        <div className="mt-3"><DemoNotice /></div>
      </Block>

      <Block title="Stat cards" note="Dashboard numbers. All figures here are DEMO.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total leads" value={128} icon={Users} trend={{ text: "+12%", tone: "up" }} hint="vs last month" demo />
          <StatCard label="Follow-ups today" value={9} icon={CalendarCheck} trend={{ text: "3 overdue", tone: "down" }} demo />
          <StatCard label="Applications" value={34} icon={FileSearch} trend={{ text: "no change", tone: "flat" }} demo />
          <StatCard label="Expected commission" value="₹4,20,000" icon={Wallet} hint="expected, not received" demo />
        </div>
      </Block>

      <Block title="Forms and validation" note="Native, labelled controls. Errors appear in red and are linked for screen readers.">
        <form onSubmit={submit} noValidate className="grid max-w-2xl gap-5">
          <Field id="ds-email" label="Email" error={errors.email}>
            <TextInput id="ds-email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
          </Field>
          <Field id="ds-select" label="Course level">
            <SelectInput id="ds-select" defaultValue=""><option value="">Select</option><option>UG</option><option>PG</option><option>Diploma</option></SelectInput>
          </Field>
          <Field id="ds-message" label="Message" error={errors.message}>
            <TextArea id="ds-message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} error={errors.message} />
          </Field>
          <Checkbox id="ds-agree" label="I understand this is a demo form." checked={form.agree} onChange={(e) => setForm({ ...form, agree: e.target.checked })} error={errors.agree} />
          <div><Button type="submit">Validate (demo)</Button></div>
          {formNote && <Alert variant="info">{formNote}</Alert>}
        </form>
      </Block>

      <Block title="Tabs, accordion, modal and menu">
        <Tabs
          label="Example tabs"
          items={[
            { id: "a", label: "Overview", content: <p className="text-sm text-navy-700">Tab panels switch with mouse or arrow keys.</p> },
            { id: "b", label: "Courses", content: <p className="text-sm text-navy-700">Another panel. Use Home and End to jump.</p> },
            { id: "c", label: "Fees", content: <p className="text-sm text-navy-700">Always confirm fees with the institution.</p> },
          ]}
        />
        <div className="mt-8 max-w-2xl">
          <Accordion
            defaultOpenId="1"
            items={[
              { id: "1", title: "Is the first counselling session free?", content: "Yes, per the current website copy." },
              { id: "2", title: "Do you guarantee admission?", content: "No. Nobody can honestly guarantee a seat." },
            ]}
          />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button variant="secondary" onClick={() => setModalOpen(true)}>Open modal</Button>
          <DropdownMenu label="Example menu" align="left" items={[{ label: "Edit (demo)", onSelect: () => undefined }, { label: "Duplicate (demo)", onSelect: () => undefined }, { label: "Remove (demo)", onSelect: () => undefined, danger: true }]} />
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Colleges", href: "/colleges" }, { label: "Example" }]} />
        </div>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Confirm demo action"
          description="Press Esc, click outside, or use the buttons to close. Focus returns to the button that opened it."
          footer={<><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={() => setModalOpen(false)}>Got it</Button></>}
        />
      </Block>

      <Block title="Data table" note="Sortable columns, search, status filter and pagination. On phones every row becomes a card. DEMO data.">
        <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_14rem]">
          <SearchInput aria-label="Search leads" placeholder="Search name, course or city" value={query} onChange={(e) => setQuery(e.target.value)} />
          <SelectInput aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value as StatusKey | "ALL")}>
            <option value="ALL">All statuses</option>
            {(["NEW", "CONTACTED", "INTERESTED", "COUNSELLING", "APPLICATION", "ADMITTED", "LOST", "NOT_INTERESTED"] as StatusKey[]).map((s) => <option key={s} value={s}>{statusMap[s].label}</option>)}
          </SelectInput>
        </div>
        <DataTable columns={leadColumns} rows={rows} rowKey={(r) => r.id} caption="Demo leads" pageSize={6} empty={<EmptyState title="No leads match" description="Try clearing the search or the status filter." />} />
      </Block>

      <Block title="Charts" note="Simple SVG charts, no extra library. DEMO numbers.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-card">
            <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Leads per month <DemoBadge /></p>
            <BarChart ariaLabel="Demo leads per month" data={[{ label: "Jul", value: 18 }, { label: "Aug", value: 26 }, { label: "Sep", value: 31 }, { label: "Oct", value: 24 }, { label: "Nov", value: 39 }]} />
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-card">
            <p className="mb-2 flex items-center gap-2 text-sm font-bold text-navy-900">Leads by status <DemoBadge /></p>
            <DonutChart ariaLabel="Demo leads by status" centerValue="128" centerLabel="total (demo)" segments={[{ label: "New", value: 40, swatch: "blue" }, { label: "In progress", value: 52, swatch: "orange" }, { label: "Admitted", value: 16, swatch: "green" }, { label: "Closed", value: 20, swatch: "soft" }]} />
          </div>
        </div>
      </Block>

      <Block title="Timeline and stepper">
        <div className="grid gap-8 lg:grid-cols-2">
          <Timeline items={[
            { title: "Enquiry received", description: "Website form (demo)", time: "01 Dec, 10:15 am", tone: "navy" },
            { title: "First call completed", description: "Student asked about UG options", time: "01 Dec, 04:40 pm", tone: "orange" },
            { title: "Counselling session booked", time: "03 Dec, 11:00 am", tone: "green" },
          ]} />
          <Stepper steps={[{ label: "Enquiry", state: "done" }, { label: "Counselling", state: "done" }, { label: "Application", state: "current" }, { label: "Admission", state: "upcoming" }]} />
        </div>
      </Block>

      <Block title="Empty and loading states">
        <div className="grid gap-6 md:grid-cols-2">
          <EmptyState title="No saved colleges yet" description="Colleges you save will appear here." action={<Button href="/colleges">Explore colleges</Button>} />
          <CardSkeleton />
        </div>
      </Block>
    </Section>
  );
}
