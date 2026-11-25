"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Compass } from "lucide-react";
import { ToolPanels } from "@/components/templates/ToolPage";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Alert } from "@/components/ui/Alert";
import { courses } from "@/data/courses";

type Area = "technical" | "business" | "health" | "creative" | "law";

const areas: Record<Area, { label: string; courseSlugs: string[] }> = {
  technical: { label: "Technical and scientific", courseSlugs: ["engineering", "science"] },
  business: { label: "Business and finance", courseSlugs: ["management", "commerce"] },
  health: { label: "Health and care", courseSlugs: ["medical"] },
  creative: { label: "Creative and hospitality", courseSlugs: ["design", "aviation-hospitality"] },
  law: { label: "Law and society", courseSlugs: ["law"] },
};

// Six simple questions. Each answer points to one interest area.
const questions: Array<{ q: string; options: Array<{ text: string; area: Area }> }> = [
  { q: "Which activity sounds most enjoyable?", options: [{ text: "Figuring out how machines or software work", area: "technical" }, { text: "Planning a small business or event", area: "business" }, { text: "Helping someone feel better", area: "health" }, { text: "Designing or making something original", area: "creative" }, { text: "Debating a topic and building an argument", area: "law" }] },
  { q: "Which school subject do you enjoy most?", options: [{ text: "Maths or Physics", area: "technical" }, { text: "Economics or Business Studies", area: "business" }, { text: "Biology", area: "health" }, { text: "Art, Languages or Design", area: "creative" }, { text: "Civics, History or English", area: "law" }] },
  { q: "In a group project you usually...", options: [{ text: "Solve the hard technical part", area: "technical" }, { text: "Organise the plan and the people", area: "business" }, { text: "Make sure everyone is okay and supported", area: "health" }, { text: "Come up with the look and the ideas", area: "creative" }, { text: "Speak up and represent the group", area: "law" }] },
  { q: "Which news story would you click first?", options: [{ text: "A new invention or gadget", area: "technical" }, { text: "A company's growth or a market trend", area: "business" }, { text: "A health or medical discovery", area: "health" }, { text: "A fashion, film or design story", area: "creative" }, { text: "A court judgement or a new law", area: "law" }] },
  { q: "Which working day sounds best?", options: [{ text: "Building and testing something", area: "technical" }, { text: "Meetings, numbers and decisions", area: "business" }, { text: "Meeting and treating people", area: "health" }, { text: "Sketching, shooting or styling", area: "creative" }, { text: "Researching cases and writing opinions", area: "law" }] },
  { q: "What do you want people to say about your work?", options: [{ text: "It works brilliantly", area: "technical" }, { text: "It made the business grow", area: "business" }, { text: "It really helped me", area: "health" }, { text: "It looks and feels amazing", area: "creative" }, { text: "It was fair and well argued", area: "law" }] },
];

export function CareerAssessment() {
  const [answers, setAnswers] = useState<(Area | null)[]>(Array(questions.length).fill(null));
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const complete = answers.every(Boolean);

  const scores = (Object.keys(areas) as Area[])
    .map((a) => ({ area: a, score: answers.filter((x) => x === a).length }))
    .sort((a, b) => b.score - a.score);
  const top = scores.filter((s) => s.score > 0 && s.score >= scores[0].score - (scores[0].score > 1 ? 1 : 0)).slice(0, 2);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!complete) { setError("Please answer all six questions."); return; }
    setError("");
    setDone(true);
  }

  return (
    <ToolPanels
      form={
        <form onSubmit={submit} noValidate>
          <h2 className="font-display text-2xl text-navy-900">Six quick questions</h2>
          <div className="mt-6 space-y-7">
            {questions.map((item, qi) => (
              <fieldset key={item.q}>
                <legend className="text-sm font-bold text-navy-900">{qi + 1}. {item.q}</legend>
                <div className="mt-3 grid gap-2">
                  {item.options.map((o) => {
                    const checked = answers[qi] === o.area;
                    return (
                      <label key={o.text} className={clsx("flex cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-3 text-sm transition", checked ? "border-saffron-500 bg-saffron-50" : "border-navy-100 hover:border-navy-300")}>
                        <input type="radio" name={`q${qi}`} className="h-4 w-4 accent-navy-900" checked={checked} onChange={() => { setAnswers((a) => a.map((x, i) => (i === qi ? o.area : x))); setDone(false); }} />
                        {o.text}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>
          {error && <p className="mt-4 text-sm font-medium text-danger-600" role="alert">{error}</p>}
          <div className="mt-6 flex gap-3">
            <Button type="submit">See my interests</Button>
            <Button variant="ghost" onClick={() => { setAnswers(Array(questions.length).fill(null)); setDone(false); setError(""); }}>Reset</Button>
          </div>
        </form>
      }
      result={
        done ? (
          <div>
            <h2 className="font-display text-2xl text-navy-900">Your interests lean towards</h2>
            <ul className="mt-5 space-y-5">
              {top.map(({ area }) => (
                <li key={area} className="rounded-2xl bg-navy-50 p-5">
                  <p className="font-display text-xl text-navy-900">{areas[area].label}</p>
                  <p className="mt-2 text-sm text-navy-700">Courses to explore:</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {areas[area].courseSlugs.map((s) => {
                      const c = courses.find((x) => x.slug === s);
                      return c ? <li key={s}><Link href={`/courses/${s}`} className="inline-block rounded-full bg-white px-3 py-1.5 text-xs font-bold text-navy-800 hover:bg-navy-100">{c.name}</Link></li> : null;
                    })}
                  </ul>
                </li>
              ))}
            </ul>
            <Alert variant="info" className="mt-6">
              This short quiz only reflects what you picked. It is not a psychometric test and does not predict success. Use it to start a conversation with a counsellor.
            </Alert>
            <Button href="/contact#enquiry" className="mt-5">Talk to a counsellor</Button>
          </div>
        ) : (
          <EmptyState icon={Compass} title="Your result will appear here" description="Answer all six questions and press See my interests." />
        )
      }
    />
  );
}
