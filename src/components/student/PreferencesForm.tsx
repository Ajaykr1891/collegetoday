"use client";

import { useState } from "react";
import clsx from "clsx";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { TextArea, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { Alert } from "@/components/ui/Alert";
import { courseLevels, courses } from "@/data/courses";
import { collegeStates } from "@/data/colleges";
import { formatInr } from "@/lib/format";

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={clsx("rounded-full border-2 px-4 py-2.5 text-sm font-semibold transition", selected ? "border-navy-900 bg-navy-900 text-white" : "border-navy-100 bg-white text-navy-800 hover:border-navy-300")}
    >
      {children}
    </button>
  );
}

const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export function PreferencesForm() {
  const [level, setLevel] = useState("UG");
  const [areas, setAreas] = useState<string[]>(["Engineering & Technology"]);
  const [states, setStates] = useState<string[]>(["Bihar"]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [applied, setApplied] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (areas.length === 0) next.areas = "Choose at least one course area.";
    const bad = (s: string) => s.trim() !== "" && (!Number.isFinite(Number(s)) || Number(s) < 0);
    if (bad(min)) next.min = "Enter a number, 0 or more.";
    if (bad(max)) next.max = "Enter a number, 0 or more.";
    if (!next.min && !next.max && min.trim() && max.trim() && Number(max) < Number(min)) next.max = "Maximum must be at least the minimum.";
    if (notes.length > 300) next.notes = "Keep notes under 300 characters.";
    setErrors(next);
    setApplied(Object.keys(next).length === 0);
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6" onChange={() => setApplied(false)}>
      <Card>
        <fieldset>
          <legend className="font-display text-xl text-navy-900">Level</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {courseLevels.map((l) => <Chip key={l.code} selected={level === l.code} onClick={() => { setLevel(l.code); setApplied(false); }}>{l.title}</Chip>)}
          </div>
        </fieldset>
      </Card>

      <Card>
        <fieldset>
          <legend className="font-display text-xl text-navy-900">Course areas</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {courses.map((c) => <Chip key={c.slug} selected={areas.includes(c.name)} onClick={() => { setAreas(toggle(areas, c.name)); setApplied(false); }}>{c.name}</Chip>)}
          </div>
          {errors.areas && <p className="mt-3 text-sm font-medium text-danger-600" role="alert">{errors.areas}</p>}
        </fieldset>
      </Card>

      <Card>
        <fieldset>
          <legend className="font-display text-xl text-navy-900">Preferred states</legend>
          <p className="mt-1 text-sm text-navy-600">Choose none to consider all of India.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {collegeStates.map((s) => <Chip key={s} selected={states.includes(s)} onClick={() => { setStates(toggle(states, s)); setApplied(false); }}>{s}</Chip>)}
          </div>
        </fieldset>
      </Card>

      <Card>
        <h2 className="font-display text-xl text-navy-900">Yearly budget (optional)</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field id="pref-min" label="Minimum per year (₹)" error={errors.min}>
            <TextInput id="pref-min" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value)} error={errors.min} />
          </Field>
          <Field id="pref-max" label="Maximum per year (₹)" error={errors.max}>
            <TextInput id="pref-max" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value)} error={errors.max} />
          </Field>
        </div>
        <div className="mt-5">
          <Field id="pref-notes" label="Anything else counsellors should know" error={errors.notes}>
            <TextArea id="pref-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} error={errors.notes} />
          </Field>
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">Apply preferences (demo)</Button>
      </div>

      {applied && (
        <Alert variant="demo" title="Preferences applied in this demo only">
          Level: {level}. Areas: {areas.join(", ")}. States: {states.length ? states.join(", ") : "All of India"}.
          {(min || max) && <> Budget: {min ? formatInr(Number(min)) : "any"} to {max ? formatInr(Number(max)) : "any"} per year.</>} Nothing was saved, and a refresh resets this page.
        </Alert>
      )}
    </form>
  );
}
