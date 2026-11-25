"use client";

import { useState } from "react";
import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { useStudentDemo } from "./StudentDemoProvider";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { SelectInput, TextInput } from "@/components/ui/Controls";
import { EmptyState } from "@/components/ui/EmptyState";

const levels = ["Class 10", "Class 12 (Science)", "Class 12 (Commerce)", "Class 12 (Arts)", "Diploma", "Graduation"];
const empty = { level: "", institution: "", board: "", year: "", score: "" };

export function EducationManager() {
  const { education, addEducation, removeEducation } = useStudentDemo();
  const [open, setOpen] = useState(false);
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof empty, string>>>({});

  const close = () => { setOpen(false); setV(empty); setErrors({}); };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!v.level) next.level = "Select a level.";
    if (v.institution.trim().length < 3) next.institution = "Enter the school or college name.";
    if (!v.board.trim()) next.board = "Enter the board or university.";
    const year = Number(v.year);
    if (!Number.isInteger(year) || year < 1990 || year > 2035) next.year = "Enter a year between 1990 and 2035.";
    if (!/^\d{1,3}(\.\d+)?\s*(%|CGPA)?$/i.test(v.score.trim())) next.score = "Enter marks like 82%, 82 or 8.2 CGPA.";
    setErrors(next);
    if (Object.keys(next).length) return;
    addEducation({ ...v, institution: v.institution.trim(), board: v.board.trim(), score: v.score.trim() });
    close();
  }

  const field = (k: keyof typeof empty, label: string, placeholder?: string) => (
    <Field id={`edu-${k}`} label={label} error={errors[k]}>
      <TextInput id={`edu-${k}`} placeholder={placeholder} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} error={errors[k]} />
    </Field>
  );

  return (
    <div>
      {education.length === 0 ? (
        <EmptyState icon={GraduationCap} title="No education added" description="Add your Class 10 and Class 12 details so counsellors can match you to courses." action={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" aria-hidden /> Add education</Button>} />
      ) : (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {education.map((e) => (
              <li key={e.id}>
                <Card className="h-full">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-saffron-700">{e.level}</p>
                      <h2 className="font-display mt-1 text-xl text-navy-900">{e.institution}</h2>
                    </div>
                    <button type="button" onClick={() => removeEducation(e.id)} aria-label={`Remove ${e.level}`} className="rounded-full p-3 text-navy-500 hover:bg-danger-50 hover:text-danger-700"><Trash2 className="h-5 w-5" aria-hidden /></button>
                  </div>
                  <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                    <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Board</dt><dd className="mt-1 text-navy-900">{e.board}</dd></div>
                    <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Year</dt><dd className="mt-1 text-navy-900">{e.year}</dd></div>
                    <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Score</dt><dd className="mt-1 text-navy-900">{e.score}</dd></div>
                  </dl>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-6"><Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" aria-hidden /> Add education</Button></div>
        </>
      )}

      <Modal open={open} onClose={close} title="Add education" description="Entries last only until you refresh this demo.">
        <form onSubmit={submit} noValidate className="grid gap-4">
          <Field id="edu-level" label="Level" error={errors.level}>
            <SelectInput id="edu-level" value={v.level} onChange={(e) => setV({ ...v, level: e.target.value })} error={errors.level}>
              <option value="">Select a level</option>
              {levels.map((l) => <option key={l}>{l}</option>)}
            </SelectInput>
          </Field>
          {field("institution", "School or college")}
          {field("board", "Board or university")}
          <div className="grid gap-4 sm:grid-cols-2">
            {field("year", "Year of passing", "e.g. 2024")}
            {field("score", "Marks", "e.g. 82% or 8.2 CGPA")}
          </div>
          <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={close}>Cancel</Button>
            <Button type="submit">Add</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
