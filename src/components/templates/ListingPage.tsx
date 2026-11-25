import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactCTA } from "@/components/sections/ContactCTA";

/**
 * Template for directory pages (colleges by state/city/course, courses, exams,
 * scholarships, blog list). Slots: `toolbar` (search/filters) and `children` (results).
 */
export function ListingPage({
  title,
  eyebrow,
  description,
  toolbar,
  children,
  showCta = true,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
  showCta?: boolean;
}) {
  return (
    <>
      <PageHeader title={title} eyebrow={eyebrow} description={description} />
      <Section tone="soft">
        {toolbar && <div className="mb-8">{toolbar}</div>}
        {children}
      </Section>
      {showCta && <ContactCTA />}
    </>
  );
}
