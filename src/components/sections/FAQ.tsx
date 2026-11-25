"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/content";

export function FAQ({ tone = "soft" }: { tone?: "white" | "soft" }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section tone={tone}>
      <SectionHeading
        eyebrow="FAQ"
        title="Questions students and parents ask"
        description="Can't find your answer? Message us on WhatsApp and we'll reply quickly."
      />
      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const open = openIndex === i;
          return (
            <div key={f.question} className={clsx("rounded-2xl border bg-white transition", open ? "border-navy-900 shadow-card" : "border-navy-100")}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-bold text-navy-900"
                >
                  {f.question}
                  <ChevronDown className={clsx("h-5 w-5 shrink-0 text-navy-500 transition-transform", open && "rotate-180 text-saffron-500")} aria-hidden />
                </button>
              </h3>
              <div
                id={`faq-${i}`}
                role="region"
                className={clsx("grid transition-all duration-300", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-sm leading-relaxed text-navy-700/80">{f.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
