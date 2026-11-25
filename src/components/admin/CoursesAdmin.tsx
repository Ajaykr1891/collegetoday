"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable, type Column } from "@/components/ui/DataTable";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { courses as seed } from "@/data/courses";
import type { Course } from "@/types";

type Draft = { name: string; short: string; duration: string; eligibility: string };
const blank: Draft = { name: "", short: "", duration: "", eligibility: "" };

export function CoursesAdmin() {
  const [rows, setRows] = useState<Course[]>(seed);
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [v, setV] = useState<Draft>(blank);
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({});

  const open = (slug: string | "new") => {
    const c = rows.find((r) => r.slug === slug);
    setV(c ? { name: c.name, short: c.short, duration: c.duration, eligibility: c.eligibility } : blank);
    setErrors({});
    setEditing(slug);
  };
  const close = () => setEditing(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n: typeof errors = {};
    if (v.name.trim().length < 3) n.name = "Enter the course name.";
    if (v.short.trim().length < 10) n.short = "Write a short description (at least 10 characters).";
    if (!v.duration.trim()) n.duration = "Enter the typical duration.";
    if (!v.eligibility.trim()) n.eligibility = "Enter the typical eligibility.";
    setErrors(n);
    if (Object.keys(n).length) return;
    if (editing === "new") {
      setRows((r) => [...r, { slug: `new-${Date.now()}`, searchTerms: [], icon: "cpu", careers: [], popular: false, ...v }]);
    } else {
      setRows((r) => r.map((c) => (c.slug === editing ? { ...c, ...v } : c)));
    }
    close();
  }

  const columns: Column<Course>[] = [
    { key: "name", header: "Course", sortValue: (r) => r.name, cell: (r) => <span className="font-bold text-navy-900">{r.name}</span> },
    { key: "duration", header: "Duration", cell: (r) => r.duration },
    { key: "eligibility", header: "Typical eligibility", cell: (r) => <span className="text-xs">{r.eligibility}</span> },
    { key: "popular", header: "Homepage", sortValue: (r) => String(r.popular), cell: (r) => (r.popular ? <Badge tone="orange">Featured</Badge> : <Badge tone="gray">Standard</Badge>) },
    { key: "actions", header: "", className: "text-right", cell: (r) => <DropdownMenu label={`Actions for ${r.name}`} items={[{ label: "Edit course", onSelect: () => open(r.slug) }, { label: "View public page", href: `/courses/${r.slug}` }]} /> },
  ];

  const f = (k: keyof Draft, label: string) => (
    <Field id={`co-${k}`} label={label} error={errors[k]}>
      <TextInput id={`co-${k}`} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} error={errors[k]} />
    </Field>
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-navy-600">Course information is general guidance. Edits here last only until you refresh.</p>
        <Button onClick={() => open("new")}><Plus className="h-4 w-4" aria-hidden /> Add course</Button>
      </div>
      <DataTable columns={columns} rows={rows} rowKey={(r) => r.slug} caption="Courses" pageSize={10} />
      <Modal open={editing !== null} onClose={close} title={editing === "new" ? "Add course" : "Edit course"} description="Demo only. Changes are not saved." footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button type="submit" form="course-form">{editing === "new" ? "Add (demo)" : "Save (demo)"}</Button></>}>
        <form id="course-form" onSubmit={submit} noValidate className="grid gap-4">
          {f("name", "Course name")}{f("short", "Short description")}{f("duration", "Typical duration")}{f("eligibility", "Typical eligibility")}
        </form>
      </Modal>
    </div>
  );
}
