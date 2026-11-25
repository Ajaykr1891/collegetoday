import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CollegeCard } from "@/components/ui/CollegeCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { featuredColleges, hasImportedData } from "@/data/colleges";

export function FeaturedColleges() {
  return (
    <Section tone="soft">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          align="left"
          eyebrow="Featured Colleges"
          title="Universities and colleges across India"
          description={
            hasImportedData
              ? "Listings are based on UGC's published university lists. Always confirm fees, seats and approvals with the institution."
              : "Sample listings shown for demonstration. Verified college details will replace these before launch."
          }
        />
        <Button href="/colleges" variant="secondary" className="self-start lg:self-auto">
          Browse all colleges <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
      <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {featuredColleges.map((c, i) => (
          <Reveal key={c.slug} delay={i * 100}>
            <CollegeCard college={c} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
