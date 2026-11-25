"use client";

import { useState } from "react";
import clsx from "clsx";
import { Clock, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { DemoBadge } from "@/components/ui/Demo";
import { Card } from "@/components/ui/Card";

// Generic aptitude questions with unambiguous answers. NOT tied to any real exam.
const questions = [
  { q: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: 2 },
  { q: "What comes next: 2, 4, 8, 16, ...?", options: ["24", "32", "30", "64"], answer: 1 },
  { q: "Which is the odd one out?", options: ["Apple", "Banana", "Carrot", "Mango"], answer: 2 },
  { q: "A vehicle travels 60 km in 1 hour. How far in 2.5 hours at the same speed?", options: ["120 km", "130 km", "150 km", "180 km"], answer: 2 },
  { q: "Choose the word closest in meaning to 'brief'.", options: ["Long", "Short", "Loud", "Heavy"], answer: 1 },
];

const upcoming = ["Sample engineering practice set", "Sample management practice set", "Sample general-knowledge set"];

export function MockTestRunner() {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [finished, setFinished] = useState(false);

  const score = answers.filter((a, i) => a === questions[i].answer).length;
  const reset = () => { setAnswers(Array(questions.length).fill(null)); setFinished(false); };
  const close = () => { setOpen(false); reset(); };

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card hover className="flex h-full flex-col">
          <div className="flex items-center gap-2"><Badge tone="orange">Try now</Badge><DemoBadge /></div>
          <h2 className="font-display mt-4 text-xl text-navy-900">Sample aptitude quiz</h2>
          <p className="mt-2 flex-1 text-sm text-navy-700/80">Five general questions to see how a mock test feels. Not linked to any real exam.</p>
          <p className="mt-4 flex items-center gap-4 text-xs text-navy-500"><span className="flex items-center gap-1"><FileQuestion className="h-4 w-4" aria-hidden /> 5 questions</span><span className="flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden /> Untimed</span></p>
          <Button className="mt-5" onClick={() => setOpen(true)}>Start quiz</Button>
        </Card>
        {upcoming.map((t) => (
          <Card key={t} className="flex h-full flex-col opacity-80">
            <div className="flex items-center gap-2"><Badge tone="gray">Coming later</Badge><DemoBadge /></div>
            <h2 className="font-display mt-4 text-xl text-navy-900">{t}</h2>
            <p className="mt-2 flex-1 text-sm text-navy-700/80">Real practice sets are not available yet.</p>
            <Button className="mt-5" variant="ghost" disabled>Not available</Button>
          </Card>
        ))}
      </div>

      <Modal
        open={open}
        onClose={close}
        title={finished ? "Quiz finished" : "Sample aptitude quiz"}
        description={finished ? undefined : "Answer all five questions, then press Submit. Nothing is saved."}
        footer={
          finished ? (
            <><Button variant="ghost" onClick={reset}>Try again</Button><Button onClick={close}>Close</Button></>
          ) : (
            <><Button variant="ghost" onClick={close}>Cancel</Button><Button onClick={() => setFinished(true)} disabled={answers.some((a) => a === null)}>Submit</Button></>
          )
        }
      >
        {finished ? (
          <div>
            <p className="font-display text-4xl text-navy-900">{score} / {questions.length}</p>
            <p className="mt-2 text-sm text-navy-700">This is a demo quiz. The score is not saved, ranked or shared.</p>
            <ul className="mt-5 space-y-2 text-sm">
              {questions.map((q, i) => (
                <li key={q.q} className="flex gap-2">
                  <span className={clsx("font-bold", answers[i] === q.answer ? "text-success-700" : "text-danger-700")}>{answers[i] === q.answer ? "Correct" : "Wrong"}</span>
                  <span className="text-navy-700">{q.q} <span className="text-navy-500">(Answer: {q.options[q.answer]})</span></span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="max-h-[50vh] space-y-6 overflow-y-auto pr-1">
            {questions.map((q, qi) => (
              <fieldset key={q.q}>
                <legend className="text-sm font-bold text-navy-900">{qi + 1}. {q.q}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {q.options.map((o, oi) => (
                    <label key={o} className={clsx("flex cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-sm", answers[qi] === oi ? "border-saffron-500 bg-saffron-50" : "border-navy-100 hover:border-navy-300")}>
                      <input type="radio" name={`mq${qi}`} className="accent-navy-900" checked={answers[qi] === oi} onChange={() => setAnswers((a) => a.map((x, i) => (i === qi ? oi : x)))} />
                      {o}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
