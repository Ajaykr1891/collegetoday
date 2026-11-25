import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Tabs } from "@/components/ui/Tabs";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { faqGroups } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers to common questions about counselling, admissions, colleges, fees and scholarships.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHeader eyebrow="Resources" title="Frequently Asked Questions" description="Straight answers for students and parents. Can't find yours? Ask us." />
      <Section tone="soft">
        <div className="mx-auto max-w-3xl">
          <h2 className="sr-only">Questions and answers</h2>
          <Tabs
            label="FAQ topics"
            items={faqGroups.map((g) => ({
              id: g.id,
              label: g.label,
              content: <Accordion items={g.items.map((f, i) => ({ id: `${g.id}-${i}`, title: f.question, content: f.answer }))} defaultOpenId={`${g.id}-0`} />,
            }))}
          />
          <div className="mt-12 rounded-3xl bg-white p-8 text-center shadow-card">
            <p className="font-display text-2xl text-navy-900">Still have a question?</p>
            <p className="mt-2 text-sm text-navy-700/80">A counsellor will be happy to help. The first session is free.</p>
            <div className="mt-5 flex justify-center"><Button href="/contact#enquiry">Ask a counsellor</Button></div>
          </div>
        </div>
      </Section>
    </>
  );
}
