import type { Metadata } from "next";
import { Suspense } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { CollegeExplorer } from "@/components/sections/CollegeExplorer";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { hasImportedData } from "@/data/colleges";

export const metadata: Metadata = {
  title: "Colleges",
  description: "Browse sample college listings across India by city, type and course.",
};

export default function CollegesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Explore"
        title="Colleges"
        description={
          hasImportedData
            ? "Search universities from UGC's published lists by state, city and name. Talk to a counsellor for current fees, seats and approvals."
            : "Browse sample college listings by city, type and course. Talk to a counsellor for verified fees, seats and approvals."
        }
      />
      <Section tone="soft">
        <AdSlot placement="P3" contained={false} className="mb-8" />
        <Suspense fallback={<p className="text-navy-500">Loading colleges…</p>}>
          <CollegeExplorer />
        </Suspense>
      </Section>
      <ContactCTA />
    </>
  );
}
