import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { CollegeFinder } from "@/components/tools/CollegeFinder";

export const metadata: Metadata = {
  title: "College Finder",
  description: "Answer three quick questions and get pointed to suitable universities and a counsellor shortlist.",
};

export default function CollegeFinderPage() {
  return (
    <>
      <PageHeader eyebrow="Tool" title="College Finder" description="Three quick questions to point you in the right direction. A counsellor can then build a proper shortlist." />
      <Section tone="soft">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-card sm:p-10">
          <CollegeFinder />
        </div>
      </Section>
    </>
  );
}
