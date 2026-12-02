import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { DetailPage } from "@/components/templates/DetailPage";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { DirectoryCard } from "@/components/directory/DirectoryCard";
import { NotProvided } from "@/components/directory/NotProvided";
import { ProfileActions } from "@/components/directory/ProfileActions";
import { VerificationBadge, verificationExplanation } from "@/components/directory/VerificationBadge";
import { admissionStatusLabels } from "@/data/directory/catalog";
import { directoryColleges } from "@/data/directory/colleges";
import { directoryMetadata } from "@/data/directory/seo";
import { formatDate, getDirectoryCollege, isUniversity, publicColleges } from "@/data/directory/queries";
import { formatInr } from "@/lib/format";
import { slugify } from "@/lib/slug";
import type { DirectoryCollege } from "@/types/directory";

type Props = { params: Promise<{ slug: string }> };

// Active listings only. An inactive listing has no public page.
const activeColleges = directoryColleges.filter((c) => c.active);
export const dynamicParams = false;
export const generateStaticParams = () => activeColleges.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const college = getDirectoryCollege((await params).slug);
  if (!college || !college.active) return {};
  return directoryMetadata({
    title: `${college.name}, ${college.city}`,
    description: `${college.name} in ${college.city}, ${college.state}. ${college.verification.status === "VERIFIED" ? "Details checked against a recorded source." : "Details are not verified yet."}`,
    path: `/college/${college.slug}`,
    items: [college],
  });
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <h2 className="font-display text-xl text-navy-900">{title}</h2>
      <div className="mt-4">{children}</div>
    </Card>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-bold uppercase tracking-wider text-navy-600">{label}</dt>
      <dd className="mt-1 break-words text-sm text-navy-900">{children}</dd>
    </div>
  );
}

const initials = (name: string) =>
  name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && w.toLowerCase() !== "sample").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export default async function CollegeProfilePage({ params }: Props) {
  const college: DirectoryCollege | undefined = getDirectoryCollege((await params).slug);
  if (!college || !college.active) notFound();

  const university = isUniversity(college);
  const v = college.verification;
  const stateHasPage = publicColleges.some((c) => c.state === college.state);
  const sameState = publicColleges.filter((c) => c.state === college.state && c.id !== college.id).slice(0, 3);
  const affiliated = university ? publicColleges.filter((c) => c.affiliatingUniversity === college.name) : [];

  return (
    <DetailPage
      eyebrow={`${university ? "Private university" : "Private college"} · ${college.city}`}
      title={college.name}
      description={`${college.city}, ${college.state}`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: university ? "Private universities" : "Private colleges", href: university ? "/private-universities" : "/private-colleges" },
        { label: college.state, href: stateHasPage ? `/private-colleges/${slugify(college.state)}` : undefined },
        { label: college.name },
      ]}
      main={
        <>
          <Card className="overflow-hidden p-0!">
            <div className="relative flex h-40 items-end bg-navy-900 p-6 sm:h-48">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(36,107,206,0.55),transparent_60%)]" aria-hidden />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 font-display text-3xl text-white" aria-hidden>{initials(college.name)}</span>
              <p className="absolute right-4 top-4 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">Logo and cover image: not provided</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-6">
              {college.isDemo && <DemoBadge />}
              <Badge tone="navy">{college.kind}</Badge>
              <Badge tone="blue">{college.ownership}</Badge>
              <VerificationBadge status={v.status} demo={college.isDemo} />
            </div>
          </Card>

          {college.isDemo && (
            <Alert variant="demo" title="Sample listing (DEMO)">
              This is a fictional college that previews the profile layout. It is not a real institution, and every missing detail is left as “Not provided” on purpose.
            </Alert>
          )}

          <Section title="Information status">
            <p className="text-sm text-navy-700">{verificationExplanation(college)}</p>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <Fact label="Status"><VerificationBadge status={v.status} demo={college.isDemo} /></Fact>
              <Fact label="Source">{v.source ? v.source.name : <NotProvided />}</Fact>
              <Fact label="Source date">{v.source ? formatDate(v.source.date) : <NotProvided />}</Fact>
              <Fact label="Last verified">{v.verifiedOn ? formatDate(v.verifiedOn) : <NotProvided>Never verified</NotProvided>}</Fact>
              <Fact label="Record last updated">{formatDate(college.updatedOn)}</Fact>
            </dl>
            <p className="mt-4 text-sm text-navy-600">
              See something wrong? <Link href="#enquiry" className="font-semibold text-navy-500 underline">Tell us</Link> and we will check it against an official source.
            </p>
          </Section>

          <Section title="Key facts">
            <dl className="grid gap-5 sm:grid-cols-2">
              <Fact label="Institution type">{college.kind}</Fact>
              <Fact label="Ownership">{college.ownership}</Fact>
              <Fact label="AISHE code">{college.aisheCode ?? <NotProvided />}</Fact>
              <Fact label="Official website">
                {college.website ? <a href={college.website} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 font-semibold text-navy-500 underline">{college.website} <ExternalLink className="h-3.5 w-3.5" aria-hidden /></a> : <NotProvided />}
              </Fact>
              <Fact label="State">{college.state}</Fact>
              <Fact label="City">{college.city}</Fact>
              <Fact label="District">{college.district ?? <NotProvided />}</Fact>
              <Fact label="Address">{college.address ? `${college.address}${college.pincode ? ` – ${college.pincode}` : ""}` : <NotProvided />}</Fact>
              <Fact label="Phone">{college.phone ?? <NotProvided />}</Fact>
              <Fact label="E-mail">{college.email ?? <NotProvided />}</Fact>
              <Fact label="Affiliating university">
                {college.affiliatingUniversity ?? (university ? "This is a university" : <NotProvided />)}
              </Fact>
              <Fact label="Admission status">{admissionStatusLabels[college.admissionStatus]}</Fact>
            </dl>
            {college.affiliatingUniversity && (
              <p className="mt-4 text-xs text-navy-600">Ownership is recorded separately. A college is not called private or government because of the university it is affiliated with.</p>
            )}
          </Section>

          <Section title="Courses and fees">
            {college.courses.length ? (
              <div className="-mx-2 overflow-x-auto px-2">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <caption className="sr-only">Courses offered by {college.name}</caption>
                  <thead>
                    <tr className="border-b border-navy-100 text-xs uppercase tracking-wider text-navy-600">
                      <th scope="col" className="py-3 pr-4 font-bold">Course</th>
                      <th scope="col" className="py-3 pr-4 font-bold">Level</th>
                      <th scope="col" className="py-3 pr-4 font-bold">Standard length</th>
                      <th scope="col" className="py-3 pr-4 font-bold">Entrance exam</th>
                      <th scope="col" className="py-3 font-bold">Fee per year</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy-100">
                    {college.courses.map((c) => (
                      <tr key={c.name}>
                        <th scope="row" className="py-3 pr-4 font-semibold text-navy-900">{c.name}<span className="block text-xs font-normal text-navy-600">{c.stream}</span></th>
                        <td className="py-3 pr-4">{c.level}</td>
                        <td className="py-3 pr-4">{c.duration ?? <NotProvided />}</td>
                        <td className="py-3 pr-4">{c.entranceExam ?? <NotProvided>Not provided</NotProvided>}</td>
                        <td className="py-3">{c.feePerYear === null ? <NotProvided /> : formatInr(c.feePerYear)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-navy-700"><NotProvided>No courses have been recorded yet.</NotProvided></p>
            )}
            <p className="mt-4 text-xs text-navy-600">Fees appear only after a verified fee notice is recorded. Programme length is the standard length of the degree, not a promise by this college. Always confirm the full cost, including hostel and exam fees, with the college.</p>
          </Section>

          <Section title="Eligibility and admission process">
            <h3 className="text-sm font-bold text-navy-900">Eligibility</h3>
            <p className="mt-1 text-sm text-navy-700">{college.eligibilityNote ?? <NotProvided />}</p>
            <h3 className="mt-5 text-sm font-bold text-navy-900">How to apply</h3>
            {college.admissionProcess.length ? (
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-navy-700">
                {college.admissionProcess.map((s) => <li key={s}>{s}</li>)}
              </ol>
            ) : <p className="mt-1 text-sm"><NotProvided /></p>}
            <p className="mt-4 text-xs text-navy-600">Admission dates are shown only when the college or a regulator has published them. None are recorded here yet. We never promise or imply guaranteed admission.</p>
          </Section>

          <Section title="Facilities and hostel">
            <dl className="grid gap-5 sm:grid-cols-2">
              <Fact label="Hostel">{college.hostel === "Not provided" ? <NotProvided /> : college.hostel}</Fact>
              <Fact label="Who can study here">{college.gender === "Not provided" ? <NotProvided /> : college.gender}</Fact>
            </dl>
            {college.facilities.length ? (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Facilities">
                {college.facilities.map((f) => <li key={f} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">{f}</li>)}
              </ul>
            ) : <p className="mt-5 text-sm"><NotProvided>No facilities recorded yet.</NotProvided></p>}
          </Section>

          <Section title="Recognition and accreditation">
            {college.recognition.length ? (
              <ul className="space-y-2 text-sm text-navy-800">
                {college.recognition.map((r) => (
                  <li key={r.body} className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{r.body}</span>
                    <Badge tone={r.state === "VERIFIED" ? "green" : "gray"}>{r.state === "VERIFIED" ? "Verified" : "Claimed, not verified"}</Badge>
                    {r.evidence && <span className="text-xs text-navy-600">Source: {r.evidence}</span>}
                  </li>
                ))}
              </ul>
            ) : <p className="text-sm"><NotProvided>No recognition or accreditation has been recorded.</NotProvided></p>}
            <p className="mt-4 text-xs text-navy-600">We show a recognition only with its source. Ask the college for its approval letter and check it with the regulator before you pay anything.</p>
          </Section>

          <Section title="Placement information">
            {college.placementNote ? <p className="text-sm text-navy-700">{college.placementNote}</p> : <p className="text-sm"><NotProvided>No placement information has been published.</NotProvided></p>}
            <p className="mt-4 text-xs text-navy-600">We publish placement facts only when they are verified and sourced. We never show invented packages, percentages, ratings or rankings.</p>
          </Section>

          <Section title="Image gallery">
            <p className="text-sm"><NotProvided>No photos have been provided for this college.</NotProvided></p>
          </Section>

          {university && (
            <Section title="Affiliated private colleges">
              {affiliated.length ? (
                <ul className="space-y-2 text-sm">
                  {affiliated.map((c) => <li key={c.id}><Link href={`/college/${c.slug}`} className="font-semibold text-navy-500 underline">{c.name}</Link> · {c.city}</li>)}
                </ul>
              ) : <p className="text-sm text-navy-700">No affiliated private colleges are recorded for this university yet. Affiliated colleges are added only from the university’s own published list.</p>}
            </Section>
          )}

          {sameState.length > 0 && (
            <section aria-labelledby="more-in-state">
              <h2 id="more-in-state" className="font-display text-xl text-navy-900">More private colleges in {college.state}</h2>
              <p className="mt-1 text-sm text-navy-600">Listed alphabetically. This is not a ranking.</p>
              <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {sameState.map((c) => <DirectoryCard key={c.id} college={c} />)}
              </div>
            </section>
          )}
        </>
      }
      aside={
        <>
          <Card>
            <h2 className="font-display text-lg text-navy-900">Save or compare</h2>
            <div className="mt-4"><ProfileActions name={college.name} /></div>
          </Card>
          <Card>
            <h2 className="font-display text-lg text-navy-900">Admission enquiry</h2>
            <p className="mt-1 mb-4 text-sm text-navy-600">Free first session. We contact you only with your consent.</p>
            <EnquiryForm compact id="enquiry" />
          </Card>
        </>
      }
    />
  );
}
