import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { CollegeComparison } from "@/components/tools/CollegeComparison";

export const metadata: Metadata = {
  title: "Compare Colleges",
  description: "Compare up to three colleges side by side using the details we hold.",
};

export default function ComparePage() {
  return (
    <>
      <PageHeader eyebrow="Tool" title="College Comparison" description="Pick up to three colleges and compare them side by side. We show facts only, never rankings." />
      <Section tone="soft">
        <CollegeComparison />
      </Section>
    </>
  );
}
