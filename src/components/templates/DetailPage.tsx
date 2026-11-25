import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { ContactCTA } from "@/components/sections/ContactCTA";

/**
 * Template for single-item pages (college details, course details, exam details).
 * `main` is the wide column; `aside` is the sticky side column (enquiry card, key facts).
 */
export function DetailPage({
  title,
  eyebrow,
  description,
  crumbs,
  main,
  aside,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  crumbs?: Crumb[];
  main: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} eyebrow={eyebrow} description={description} crumbs={crumbs} />
      <Section tone="soft">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="min-w-0 space-y-8">{main}</div>
          {aside && <aside className="space-y-6 lg:sticky lg:top-24">{aside}</aside>}
        </div>
      </Section>
      <ContactCTA />
    </>
  );
}
