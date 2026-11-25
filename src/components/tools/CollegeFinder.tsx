"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, RotateCcw } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { CollegeCard } from "@/components/ui/CollegeCard";
import { SelectInput } from "@/components/ui/Controls";
import { Field } from "@/components/ui/Field";
import { courseLevels, courses } from "@/data/courses";
import { colleges } from "@/data/colleges";
import { whatsappLink } from "@/data/site";
import { slugify } from "@/lib/slug";

const labels = ["Level", "Interest", "Location"];
const stateNames = Array.from(new Set(colleges.map((c) => c.state))).sort();

function Choice({ selected, onClick, title, hint }: { selected: boolean; onClick: () => void; title: string; hint?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={clsx(
        "rounded-2xl border-2 p-5 text-left transition",
        selected ? "border-saffron-500 bg-saffron-50" : "border-navy-100 bg-white hover:border-navy-300",
      )}
    >
      <span className="block font-display text-lg text-navy-900">{title}</span>
      {hint && <span className="mt-1 block text-sm text-navy-600">{hint}</span>}
    </button>
  );
}

/** Three quick questions, then a short list from the university listings plus a counsellor handoff. */
export function CollegeFinder() {
  const [step, setStep] = useState(0);
  const [level, setLevel] = useState("");
  const [interest, setInterest] = useState("");
  const [state, setState] = useState("");
  const done = step === 3;

  const canNext = (step === 0 && level) || (step === 1 && interest) || step === 2;
  const matches = state ? colleges.filter((c) => c.state === state).slice(0, 3) : [];
  const message = `Hi College Today, I used the College Finder. Level: ${level || "not sure"}. Interest: ${interest || "not sure"}. State: ${state || "any"}. Please suggest colleges.`;

  return (
    <div>
      <div className="mb-8">
        <Stepper steps={labels.map((l, i) => ({ label: l, state: i < step || done ? "done" : i === step ? "current" : "upcoming" }))} />
      </div>

      {step === 0 && (
        <fieldset>
          <legend className="font-display text-2xl text-navy-900">Which level are you looking for?</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {courseLevels.map((l) => <Choice key={l.code} selected={level === l.code} onClick={() => setLevel(l.code)} title={l.title} hint={l.who} />)}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset>
          <legend className="font-display text-2xl text-navy-900">What are you most interested in?</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {courses.map((c) => <Choice key={c.slug} selected={interest === c.name} onClick={() => setInterest(c.name)} title={c.name} />)}
            <Choice selected={interest === "Not sure yet"} onClick={() => setInterest("Not sure yet")} title="Not sure yet" hint="A counsellor can help you decide" />
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <div>
          <h2 className="font-display text-2xl text-navy-900">Where would you like to study?</h2>
          <div className="mt-5 max-w-sm">
            <Field id="finder-state" label="State (optional)">
              <SelectInput id="finder-state" value={state} onChange={(e) => setState(e.target.value)}>
                <option value="">Anywhere in India</option>
                {stateNames.map((s) => <option key={s}>{s}</option>)}
              </SelectInput>
            </Field>
          </div>
        </div>
      )}

      {done && (
        <div>
          <h2 className="font-display text-2xl text-navy-900">Your answers</h2>
          <p className="mt-2 text-navy-700">
            Level: <strong>{level}</strong> · Interest: <strong>{interest}</strong> · State: <strong>{state || "Anywhere in India"}</strong>
          </p>
          <p className="mt-3 text-sm text-navy-600">
            Our listings do not yet include course or level details, so we can only narrow by state here. For a proper shortlist, send these answers to a counsellor.
          </p>
          {state && matches.length > 0 && (
            <div className="mt-6">
              <p className="mb-3 text-sm font-bold text-navy-900">Universities listed in {state}</p>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{matches.map((c) => <CollegeCard key={c.slug} college={c} />)}</div>
              <p className="mt-4 text-sm"><Link href={`/colleges/state/${slugify(state)}`} className="font-semibold text-navy-500 underline">See all colleges in {state}</Link></p>
            </div>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappLink(message)} external variant="whatsapp"><MessageCircle className="h-4 w-4" aria-hidden /> Send answers on WhatsApp</Button>
            <Button href="/contact#enquiry" variant="secondary">Book free counselling</Button>
          </div>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        {done ? (
          <Button variant="ghost" onClick={() => { setStep(0); setLevel(""); setInterest(""); setState(""); }}><RotateCcw className="h-4 w-4" aria-hidden /> Start again</Button>
        ) : (
          <>
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}><ArrowLeft className="h-4 w-4" aria-hidden /> Back</Button>
            <Button onClick={() => setStep((s) => s + 1)} disabled={!canNext}>{step === 2 ? "See results" : "Next"} <ArrowRight className="h-4 w-4" aria-hidden /></Button>
          </>
        )}
      </div>
    </div>
  );
}
