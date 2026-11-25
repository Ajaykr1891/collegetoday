import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { AdSlot } from "@/components/ads/AdSlot";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { FAQ } from "@/components/sections/FAQ";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Admission Process",
  description: "Our simple four-step admission process, with the documents you need to prepare.",
};

const documents = [
  "10th & 12th mark sheets and passing certificates",
  "Entrance exam scorecard (JEE / NEET / CUET / CAT, if applicable)",
  "Transfer / migration certificate",
  "Aadhaar card and passport-size photographs",
  "Category or income certificate (if applicable)",
  "Gap or character certificate (as required)",
];

export default function AdmissionProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title="Admission Process"
        description="No jargon, no guesswork. Here's exactly how we take you from your first call to a confirmed seat."
      />
      <AdmissionSteps showCta={false} />
      <AdSlot placement="P4" />

      <Section tone="soft">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow="Be Prepared"
            title="Documents checklist"
            description="Keep these ready (originals and scanned copies) so applications move quickly. Requirements vary by college, and we'll confirm yours."
          />
          <Reveal>
            <ul className="space-y-3">
              {documents.map((d) => (
                <li key={d} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-card">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" aria-hidden />
                  <span className="text-sm text-navy-700">{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <FAQ tone="white" />
      <ContactCTA />
    </>
  );
}
