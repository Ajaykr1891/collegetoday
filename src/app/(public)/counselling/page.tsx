import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Alert } from "@/components/ui/Alert";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CounsellingBenefits } from "@/components/sections/CounsellingBenefits";

export const metadata: Metadata = {
  title: "Admission Counselling",
  description: "Personal admission counselling for students across India: course choice, college shortlisting and application help.",
};

const covers = [
  ["Choosing a course", "Match your interests, marks and goals to course options."],
  ["Shortlisting colleges", "Compare colleges on what matters to you, with questions to verify."],
  ["Entrance exams", "Understand which exams matter and what to check officially."],
  ["Applications", "Help with forms, documents and deadlines."],
  ["Fees and scholarships", "Know what to ask about total cost and where to look for support."],
  ["Parents' questions", "Clear, jargon-free answers so the family decides together."],
];

const steps = [
  ["Share your details", "Fill in the short form or call us."],
  ["First conversation", "A counsellor listens to your goals, marks and budget."],
  ["Shortlist and plan", "You get options to compare and a plan for exams and applications."],
  ["Apply with support", "We assist with applications; the decision always stays with you."],
];

export default function CounsellingPage() {
  return (
    <>
      <PageHeader eyebrow="Counselling" title="Admission Counselling" description="Personal guidance for choosing a course and a college, and for applying with confidence." />

      <Section>
        <SectionHeading eyebrow="What we help with" title="Guidance from first question to application" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {covers.map(([title, text], i) => (
            <Reveal key={title} delay={i * 60}>
              <Card hover className="h-full">
                <h3 className="font-display text-lg text-navy-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="How it works" title="A simple four-step process" />
            <ol className="mt-8 space-y-6">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg text-navy-900">{title}</h3>
                    <p className="mt-1 text-sm text-navy-700/80">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Alert variant="info" className="mt-8" title="An honest promise">
              We cannot guarantee admission to any college. We can guide you honestly and help you apply well.
            </Alert>
          </div>
          <EnquiryForm id="counselling-enquiry" />
        </div>
      </Section>

      <CounsellingBenefits />
    </>
  );
}
