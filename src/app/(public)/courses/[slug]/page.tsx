import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { DetailPage } from "@/components/templates/DetailPage";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { courses } from "@/data/courses";
import { exams } from "@/data/exams";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  return course ? { title: course.name, description: course.short } : {};
}

export default async function CourseDetailsPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  const relatedExams = exams.filter((e) => e.courseSlugs.includes(course.slug));

  return (
    <DetailPage
      eyebrow="Course"
      title={course.name}
      description={course.short}
      crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/courses" }, { label: course.name }]}
      main={
        <>
          <Alert variant="info" title="General information">
            Duration and eligibility are typical and vary by institution and programme. Confirm them with the college you are considering.
          </Alert>
          <AdSlot placement="P4" context={{ course: course.name }} contained={false} />
          <Card>
            <h2 className="font-display text-2xl text-navy-900">At a glance</h2>
            <dl className="mt-5 grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Typical duration</dt>
                <dd className="mt-1 font-semibold text-navy-900">{course.duration}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Typical eligibility</dt>
                <dd className="mt-1 font-semibold text-navy-900">{course.eligibility}</dd>
              </div>
            </dl>
            <h3 className="font-display mt-6 text-lg text-navy-900">Career paths students explore</h3>
            <div className="mt-3 flex flex-wrap gap-2">{course.careers.map((c) => <Badge key={c} tone="orange">{c}</Badge>)}</div>
            <p className="mt-3 text-xs text-navy-500">Examples only. Outcomes depend on the institution, your effort and the job market.</p>
          </Card>
          {relatedExams.length > 0 && (
            <Card>
              <h2 className="font-display text-2xl text-navy-900">Entrance exams to look at</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {relatedExams.map((e) => <li key={e.slug}><Link href={`/exams/${e.slug}`} className="inline-block rounded-full bg-navy-50 px-4 py-2 text-sm font-bold text-navy-800 hover:bg-navy-100">{e.name}</Link></li>)}
              </ul>
            </Card>
          )}
          <Card>
            <h2 className="font-display text-2xl text-navy-900">Find colleges</h2>
            <p className="mt-2 text-sm text-navy-700/80">Verified course-wise listings are being prepared. A counsellor can shortlist colleges for this course based on your marks and budget.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact#enquiry">Free counselling</Button>
              <Button href={`/colleges/course/${course.slug}`} variant="ghost">See course page preview</Button>
            </div>
          </Card>
        </>
      }
    />
  );
}
