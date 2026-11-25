import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { DetailPage } from "@/components/templates/DetailPage";
import { CollegeCard } from "@/components/ui/CollegeCard";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { Card } from "@/components/ui/Card";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { colleges, demoColleges } from "@/data/colleges";
import { getCollegeBySlug, getState, relatedColleges } from "@/data/college-queries";
import { slugify } from "@/lib/slug";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => [...colleges, ...demoColleges].map((c) => ({ slug: c.slug }));

// Unverified listings are kept out of search engines until a person verifies them.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const college = getCollegeBySlug((await params).slug);
  if (!college) return {};
  return {
    title: college.name,
    description: `${college.name}, ${college.city}, ${college.state}. Listing details and questions to ask before applying.`,
    robots: { index: false, follow: true },
  };
}

const checklist = [
  "Is the institution recognised by UGC / AICTE / NMC / BCI (as applicable to the course)?",
  "What are the exact fees for the full course, including hostel and exam fees?",
  "Which entrance exam or merit rule decides admission, and what are the official dates?",
  "What are the real placement or progression records, shown with source?",
  "What is the refund policy if you withdraw?",
];

export default async function CollegeDetailsPage({ params }: Props) {
  const college = getCollegeBySlug((await params).slug);
  if (!college) notFound();
  const related = college.sample ? [] : relatedColleges(college);

  return (
    <DetailPage
      eyebrow={`${college.type} · ${college.city}`}
      title={college.name}
      description={`${college.city}, ${college.state}`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Colleges", href: "/colleges" },
        // Demo colleges can sit in a state that has no real listings, so no state page exists for them.
        { label: college.state, href: getState(slugify(college.state)) ? `/colleges/state/${slugify(college.state)}` : undefined },
        { label: college.name },
      ]}
      main={
        <>
          {college.sample ? (
            <Alert variant="demo" title="Sample listing (DEMO)">This is a fictional college used to show the page layout. It is not a real institution.</Alert>
          ) : (
            <Alert variant="warning" title="Not verified by College Today">
              This listing comes from a public list{college.source ? ` (${college.source})` : ""}. Fees, courses, seats and approvals have not been verified. Always confirm with the institution.
            </Alert>
          )}

          <Card>
            <h2 className="font-display text-2xl text-navy-900">Listing details</h2>
            <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                ["Type", college.type],
                ["City", college.city],
                ["State", college.state],
                ["Source", college.source ?? (college.sample ? "DEMO data" : "Not recorded")],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-navy-500">{k}</dt>
                  <dd className="mt-1 font-semibold text-navy-900">{v}</dd>
                </div>
              ))}
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Verification</dt>
                <dd className="mt-1"><Badge tone="gray">Unverified</Badge></dd>
              </div>
              {college.website && (
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Official website</dt>
                  <dd className="mt-1">
                    <a href={college.website} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 font-semibold text-navy-500 hover:underline">
                      Visit site <ExternalLink className="h-4 w-4" aria-hidden />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            {college.courses.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-navy-500">Courses (sample)</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {college.courses.map((c) => <Badge key={c} tone="gray">{c}</Badge>)}
                </div>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="font-display text-2xl text-navy-900">Questions to ask before you apply</h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-800">
              {checklist.map((q) => (
                <li key={q} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron-500" aria-hidden />{q}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-navy-600">Not sure how to check these? <Link href="/counselling" className="font-semibold text-navy-500 underline">Talk to a counsellor</Link>.</p>
          </Card>

          {related.length > 0 && (
            <section aria-labelledby="related-title">
              <h2 id="related-title" className="font-display mb-5 text-2xl text-navy-900">More in {college.state}</h2>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {related.map((c) => <CollegeCard key={c.slug} college={c} />)}
              </div>
            </section>
          )}
        </>
      }
      aside={<EnquiryForm compact id="college-enquiry" />}
    />
  );
}
