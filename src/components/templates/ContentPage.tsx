import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Alert } from "@/components/ui/Alert";

/**
 * Template for text-heavy pages: Privacy Policy, Terms, Disclaimer, FAQs, blog
 * articles. Put the article body inside as normal headings (h2/h3), paragraphs
 * and lists; the `.prose-ct` styles take care of the rest.
 * Set `draft` for legal text that has not been reviewed by a lawyer yet.
 */
export function ContentPage({
  title,
  eyebrow,
  description,
  updated,
  draft = false,
  children,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  /** Last updated, already formatted, e.g. "24 Nov 2026" */
  updated?: string;
  draft?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} eyebrow={eyebrow} description={description} />
      <Section>
        <div className="mx-auto max-w-3xl">
          {draft && (
            <Alert variant="warning" title="Draft - not yet legally reviewed" className="mb-8">
              This text is a working draft prepared for the owner. It must be reviewed by a qualified lawyer before the site is launched.
            </Alert>
          )}
          {updated && <p className="mb-6 text-sm text-navy-500">Last updated: {updated}</p>}
          <article className="prose-ct">{children}</article>
        </div>
      </Section>
    </>
  );
}
