"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Tabs } from "@/components/ui/Tabs";
import { Card } from "@/components/ui/Card";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { Checkbox, TextArea, TextInput } from "@/components/ui/Controls";
import { Toggle } from "@/components/ui/Toggle";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { cmsPages } from "@/data/demo/admin";
import { posts } from "@/data/blog";
import { faqGroups } from "@/data/faqs";
import { testimonials } from "@/data/content";
import { formatDate } from "@/lib/format";

function PagesTab() {
  const [open, setOpen] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");
  const [note, setNote] = useState("");
  const page = cmsPages.find((p) => p.id === open);
  const columns: Column<(typeof cmsPages)[number]>[] = [
    { key: "title", header: "Content block", sortValue: (r) => r.title, cell: (r) => <span className="font-bold text-navy-900">{r.title}</span> },
    { key: "section", header: "Page", cell: (r) => r.section },
    { key: "updated", header: "Last edited", sortValue: (r) => r.updated, cell: (r) => formatDate(r.updated) },
    { key: "edit", header: "", className: "text-right", cell: (r) => <button type="button" onClick={() => { setOpen(r.id); setText(""); setErr(""); }} className="px-2 py-3 text-sm font-bold text-navy-900 hover:text-saffron-700">Edit</button> },
  ];
  return (
    <div className="space-y-4">
      <DataTable columns={columns} rows={cmsPages} rowKey={(r) => r.id} caption="Website content blocks (demo)" pageSize={8} />
      {note && <Alert variant="demo">{note}</Alert>}
      <Modal open={open !== null} onClose={() => setOpen(null)} title={page?.title ?? "Edit"} description="Demo editor. Text is not stored or published." footer={<><Button variant="ghost" onClick={() => setOpen(null)}>Cancel</Button><Button onClick={() => { if (text.trim().length < 10) { setErr("Write at least 10 characters."); return; } setNote(`"${page?.title}" checked. Nothing was published.`); setOpen(null); }}>Check (demo)</Button></>}>
        <Field id="cms-text" label="New text" error={err}><TextArea id="cms-text" rows={5} value={text} onChange={(e) => setText(e.target.value)} error={err} /></Field>
      </Modal>
    </div>
  );
}

function FaqTab() {
  const [items, setItems] = useState(faqGroups.flatMap((g) => g.items.map((f, i) => ({ id: `${g.id}-${i}`, ...f }))).slice(0, 8));
  const [v, setV] = useState({ question: "", answer: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  function add(e: React.FormEvent) {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (v.question.trim().length < 8 || !v.question.trim().endsWith("?")) n.question = "Write a question that ends with a question mark.";
    if (v.answer.trim().length < 20) n.answer = "Write a helpful answer (at least 20 characters).";
    setErrors(n);
    if (Object.keys(n).length) return;
    setItems((l) => [{ id: `n${Date.now()}`, question: v.question.trim(), answer: v.answer.trim() }, ...l]);
    setV({ question: "", answer: "" });
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <ul className="space-y-3">
        {items.map((f) => (
          <li key={f.id} className="flex items-start justify-between gap-3 rounded-2xl bg-white p-4 shadow-card">
            <div className="min-w-0"><p className="font-bold text-navy-900">{f.question}</p><p className="mt-1 line-clamp-2 text-sm text-navy-700">{f.answer}</p></div>
            <button type="button" aria-label={`Remove: ${f.question}`} onClick={() => setItems((l) => l.filter((x) => x.id !== f.id))} className="shrink-0 rounded-full p-2 text-navy-500 hover:bg-danger-50 hover:text-danger-700"><Trash2 className="h-5 w-5" aria-hidden /></button>
          </li>
        ))}
      </ul>
      <Card>
        <h2 className="font-display text-xl text-navy-900">Add a question</h2>
        <form onSubmit={add} noValidate className="mt-4 grid gap-4">
          <Field id="faq-q" label="Question" error={errors.question}><TextInput id="faq-q" value={v.question} onChange={(e) => setV({ ...v, question: e.target.value })} error={errors.question} /></Field>
          <Field id="faq-a" label="Answer" error={errors.answer}><TextArea id="faq-a" rows={4} value={v.answer} onChange={(e) => setV({ ...v, answer: e.target.value })} error={errors.answer} /></Field>
          <p className="text-xs text-navy-500">Answers must not promise admission or state fees, dates or rankings without a source.</p>
          <Button type="submit"><Plus className="h-4 w-4" aria-hidden /> Add (demo)</Button>
        </form>
      </Card>
    </div>
  );
}

function BlogTab() {
  const [published, setPublished] = useState<Record<string, boolean>>({});
  return (
    <div>
      <Alert variant="demo" className="mb-4" title="Sample articles">These drafts need editorial review before publishing. The switches below change this page only.</Alert>
      <ul className="divide-y divide-navy-100 rounded-3xl bg-white px-5 shadow-card">
        {posts.map((p) => (
          <li key={p.slug} className="flex flex-wrap items-center justify-between gap-3">
            <div className="py-4"><p className="font-bold text-navy-900">{p.title}</p><p className="text-xs text-navy-500">{p.category} · {p.readMinutes} min read</p></div>
            <div className="flex items-center gap-3"><Badge tone={published[p.slug] ? "green" : "gray"}>{published[p.slug] ? "Published" : "Draft"}</Badge><Toggle label={`Publish ${p.title}`} checked={Boolean(published[p.slug])} onChange={(val) => setPublished((s) => ({ ...s, [p.slug]: val }))} /></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function TestimonialsTab() {
  const [consent, setConsent] = useState<Record<string, boolean>>({});
  const [live, setLive] = useState<Record<string, boolean>>({});
  const [blocked, setBlocked] = useState("");
  return (
    <div className="space-y-4">
      <Alert variant="warning" title="Real reviews only">A testimonial may go live only if a real student gave consent. The current entries are DEMO placeholders.</Alert>
      <ul className="grid gap-4 md:grid-cols-2">
        {testimonials.map((t) => (
          <li key={t.name}>
            <Card className="h-full">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-500">{t.name} <DemoBadge /></p>
              <p className="mt-2 text-sm text-navy-800">{t.quote}</p>
              <div className="mt-4 space-y-2">
                <Checkbox id={`cons-${t.name}`} label="Written consent from this person is on file" checked={Boolean(consent[t.name])} onChange={(e) => { setConsent((s) => ({ ...s, [t.name]: e.target.checked })); if (!e.target.checked) setLive((s) => ({ ...s, [t.name]: false })); }} />
                <Toggle label="Show on website" checked={Boolean(live[t.name])} onChange={(val) => { if (val && !consent[t.name]) { setBlocked(t.name); return; } setBlocked(""); setLive((s) => ({ ...s, [t.name]: val })); }} description={consent[t.name] ? undefined : "Needs consent first"} />
                {blocked === t.name && <p className="text-xs font-medium text-danger-600" role="alert">Tick the consent box first. A testimonial cannot go live without it.</p>}
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CmsManager() {
  return (
    <Tabs
      label="Website content"
      items={[
        { id: "pages", label: "Pages", content: <PagesTab /> },
        { id: "faqs", label: "FAQs", content: <FaqTab /> },
        { id: "blog", label: "Blog", content: <BlogTab /> },
        { id: "testimonials", label: "Testimonials", content: <TestimonialsTab /> },
      ]}
    />
  );
}
