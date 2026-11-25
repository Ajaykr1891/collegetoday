"use client";

import { useState } from "react";
import { Target } from "lucide-react";
import { ToolPanels } from "@/components/templates/ToolPage";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { exams } from "@/data/exams";
import { collegeStates } from "@/data/colleges";

type Values = { exam: string; score: string; category: string; state: string };
const empty: Values = { exam: "", score: "", category: "", state: "" };
const categories = ["General", "EWS", "OBC", "SC", "ST", "Other"];

/**
 * UI ONLY. There is no prediction engine and no admission-cutoff data, so this
 * form validates input and then says so plainly instead of inventing results.
 */
export function CollegePredictor() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [submitted, setSubmitted] = useState<Values | null>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!v.exam) next.exam = "Select an exam.";
    if (!v.score.trim() || !Number.isFinite(Number(v.score)) || Number(v.score) <= 0) next.score = "Enter your score or rank as a positive number.";
    if (!v.category) next.category = "Select a category.";
    setErrors(next);
    setSubmitted(Object.keys(next).length ? null : v);
  }

  return (
    <ToolPanels
      form={
        <form onSubmit={submit} noValidate className="grid gap-5">
          <h2 className="font-display text-2xl text-navy-900">Your exam details</h2>
          <Field id="pred-exam" label="Entrance exam" error={errors.exam}>
            <SelectInput id="pred-exam" value={v.exam} onChange={set("exam")} error={errors.exam}>
              <option value="">Select an exam</option>
              {exams.map((e) => <option key={e.slug} value={e.name}>{e.name}</option>)}
              <option value="Other">Other</option>
            </SelectInput>
          </Field>
          <Field id="pred-score" label="Score or rank" error={errors.score}>
            <TextInput id="pred-score" inputMode="numeric" placeholder="e.g. 12500" value={v.score} onChange={set("score")} error={errors.score} />
          </Field>
          <Field id="pred-category" label="Category" error={errors.category}>
            <SelectInput id="pred-category" value={v.category} onChange={set("category")} error={errors.category}>
              <option value="">Select a category</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </SelectInput>
          </Field>
          <Field id="pred-state" label="Preferred state (optional)">
            <SelectInput id="pred-state" value={v.state} onChange={set("state")}>
              <option value="">Anywhere in India</option>
              {collegeStates.map((s) => <option key={s}>{s}</option>)}
            </SelectInput>
          </Field>
          <div className="flex gap-3">
            <Button type="submit">Check</Button>
            <Button variant="ghost" onClick={() => { setV(empty); setErrors({}); setSubmitted(null); }}>Reset</Button>
          </div>
        </form>
      }
      result={
        submitted ? (
          <div>
            <h2 className="font-display flex items-center gap-2 text-2xl text-navy-900">Result <DemoBadge /></h2>
            <Alert variant="demo" className="mt-4" title="No prediction was calculated">
              The college predictor is not built yet. It needs official past cutoff data for each exam, category and year, which we do not have. Nothing below is a real match.
            </Alert>
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
              <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Exam</dt><dd className="mt-1 font-semibold text-navy-900">{submitted.exam}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Score / rank</dt><dd className="mt-1 font-semibold text-navy-900">{submitted.score}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Category</dt><dd className="mt-1 font-semibold text-navy-900">{submitted.category}</dd></div>
              <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">State</dt><dd className="mt-1 font-semibold text-navy-900">{submitted.state || "Anywhere"}</dd></div>
            </dl>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-navy-500">Layout preview of future results</p>
            <ul className="mt-3 space-y-3">
              {["College name", "College name", "College name"].map((n, i) => (
                <li key={i} className="flex items-center justify-between rounded-2xl border border-dashed border-navy-200 px-4 py-3 text-sm text-navy-500">
                  <span>{n} · course</span><span>chance: not calculated</span>
                </li>
              ))}
            </ul>
            <Button href="/contact#enquiry" className="mt-6">Ask a counsellor instead</Button>
          </div>
        ) : (
          <EmptyState icon={Target} title="Results will appear here" description="Enter your details and press Check to see how this tool will work." />
        )
      }
    />
  );
}
