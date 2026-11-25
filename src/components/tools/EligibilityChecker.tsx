"use client";

import { useState } from "react";
import Link from "next/link";
import { ListChecks } from "lucide-react";
import { ToolPanels } from "@/components/templates/ToolPage";
import { Field } from "@/components/ui/Field";
import { SelectInput } from "@/components/ui/Controls";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Alert } from "@/components/ui/Alert";

type Level = "ug" | "pg" | "diploma";

// General pathways only. Real eligibility depends on the institution and exam.
const options: Record<Level, { label: string; field: string; choices: Record<string, { label: string; courses: string[] }> }> = {
  ug: {
    label: "Undergraduate (UG)",
    field: "Your Class 12 stream",
    choices: {
      pcm: { label: "Science with Physics, Chemistry, Maths", courses: ["B.Tech / B.E. (usually through an entrance exam)", "B.Sc programmes", "BCA", "BBA", "B.Com", "BA", "Architecture (often needs Maths and a design/aptitude test)"] },
      pcb: { label: "Science with Physics, Chemistry, Biology", courses: ["MBBS / BDS (through NEET-UG)", "Nursing and allied health programmes", "B.Pharm", "B.Sc (life sciences)", "BBA", "BA"] },
      commerce: { label: "Commerce", courses: ["B.Com", "BBA", "BCA (some institutions ask for Maths)", "BA (Economics and others)", "Integrated law programmes (through an entrance exam)"] },
      arts: { label: "Arts / Humanities", courses: ["BA programmes", "Integrated law programmes (through an entrance exam)", "BBA", "Mass communication and journalism", "Design and fine arts (often needs an aptitude test)"] },
    },
  },
  pg: {
    label: "Postgraduate (PG)",
    field: "Your bachelor's degree area",
    choices: {
      engineering: { label: "Engineering / Technology", courses: ["M.Tech (often through GATE)", "MBA (through a management entrance test)", "MCA (some institutions)"] },
      science: { label: "Science", courses: ["M.Sc", "MBA", "MCA (some institutions ask for Maths)"] },
      commerce: { label: "Commerce", courses: ["M.Com", "MBA", "Professional courses such as CA or CS (through their own bodies)"] },
      arts: { label: "Arts / Humanities", courses: ["MA programmes", "MBA", "Mass communication and journalism"] },
      law: { label: "Law", courses: ["LL.M.", "MBA", "Judiciary and other exam routes (separate preparation)"] },
    },
  },
  diploma: {
    label: "Diploma",
    field: "Your highest completed class",
    choices: {
      c10: { label: "Class 10", courses: ["Polytechnic engineering diplomas (state admission process)", "Skill and trade programmes", "Some design and hospitality certificates"] },
      c12: { label: "Class 12", courses: ["Diploma in pharmacy (stream rules apply)", "Hotel management diplomas", "Fashion, interior and animation diplomas", "Lateral-entry diploma routes (rules vary)"] },
    },
  },
};

const guideHref: Record<Level, string> = { ug: "/admission/ug", pg: "/admission/pg", diploma: "/admission/diploma" };

export function EligibilityChecker() {
  const [level, setLevel] = useState<Level | "">("");
  const [choice, setChoice] = useState("");
  const [submitted, setSubmitted] = useState<{ level: Level; choice: string } | null>(null);
  const [error, setError] = useState("");

  const current = level ? options[level] : null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!level || !choice) {
      setError("Please choose both options.");
      setSubmitted(null);
      return;
    }
    setError("");
    setSubmitted({ level, choice });
  }

  const result = submitted ? options[submitted.level].choices[submitted.choice] : null;

  return (
    <ToolPanels
      form={
        <form onSubmit={submit} noValidate className="grid gap-5">
          <h2 className="font-display text-2xl text-navy-900">Tell us where you stand</h2>
          <Field id="elig-level" label="Level you want to study" error={!level && error ? error : undefined}>
            <SelectInput id="elig-level" value={level} onChange={(e) => { setLevel(e.target.value as Level | ""); setChoice(""); setSubmitted(null); }} error={!level && error ? error : undefined}>
              <option value="">Select a level</option>
              {(Object.keys(options) as Level[]).map((k) => <option key={k} value={k}>{options[k].label}</option>)}
            </SelectInput>
          </Field>
          <Field id="elig-choice" label={current?.field ?? "Your background"} error={level && !choice && error ? error : undefined}>
            <SelectInput id="elig-choice" value={choice} disabled={!current} onChange={(e) => { setChoice(e.target.value); setSubmitted(null); }} error={level && !choice && error ? error : undefined}>
              <option value="">{current ? "Select" : "Choose a level first"}</option>
              {current && Object.entries(current.choices).map(([k, c]) => <option key={k} value={k}>{c.label}</option>)}
            </SelectInput>
          </Field>
          <div><Button type="submit">See pathways</Button></div>
        </form>
      }
      result={
        submitted && result ? (
          <div>
            <h2 className="font-display text-2xl text-navy-900">Pathways commonly open to you</h2>
            <p className="mt-1 text-sm text-navy-600">{options[submitted.level].label} · {result.label}</p>
            <ul className="mt-5 space-y-3 text-sm text-navy-800">
              {result.courses.map((c) => <li key={c} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron-500" aria-hidden />{c}</li>)}
            </ul>
            <Alert variant="warning" className="mt-6" title="This is a starting point, not a decision">
              Minimum marks, subjects, age limits and entrance exams differ by course and institution. Always check each college&apos;s official eligibility rules.
            </Alert>
            <p className="mt-4 text-sm"><Link href={guideHref[submitted.level]} className="font-semibold text-navy-500 underline">Read the full admission guide</Link></p>
          </div>
        ) : (
          <EmptyState icon={ListChecks} title="Your pathways will appear here" description="Choose your level and background, then press See pathways." />
        )
      }
    />
  );
}
