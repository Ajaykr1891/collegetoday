import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/templates/DetailPage";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { courses } from "@/data/courses";
import { examChecklist, exams, getExam } from "@/data/exams";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => exams.map((e) => ({ slug: e.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exam = getExam(slug);
  return exam ? { title: `${exam.name} - ${exam.fullName}`, description: exam.summary } : {};
}

export default async function ExamDetailsPage({ params }: Props) {
  const { slug } = await params;
  const exam = getExam(slug);
  if (!exam) notFound();
  const related = courses.filter((c) => exam.courseSlugs.includes(c.slug));

  return (
    <DetailPage
      eyebrow={`${exam.level} · ${exam.area}`}
      title={exam.name}
      description={exam.fullName}
      crumbs={[{ label: "Home", href: "/" }, { label: "Entrance Exams", href: "/exams" }, { label: exam.name }]}
      main={
        <>
          <Alert variant="warning" title="Check the official notice">
            Dates, eligibility, pattern, syllabus and fees change each year. This page does not list them. Use the official website of {exam.conductedBy} for current details.
          </Alert>
          <Card>
            <h2 className="font-display text-2xl text-navy-900">About {exam.name}</h2>
            <p className="mt-3 leading-relaxed text-navy-800">{exam.summary}</p>
            <p className="mt-4 text-sm text-navy-600">Conducted by: <strong className="text-navy-900">{exam.conductedBy}</strong> <Badge tone="gray">Not re-verified</Badge></p>
            <h3 className="font-display mt-6 text-lg text-navy-900">Commonly used for</h3>
            <ul className="mt-2 space-y-2 text-sm text-navy-800">
              {exam.usedFor.map((u) => <li key={u} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron-500" aria-hidden />{u}</li>)}
            </ul>
          </Card>
          <Card>
            <h2 className="font-display text-2xl text-navy-900">What to check on the official website</h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-800">
              {examChecklist.map((c) => <li key={c} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-navy-500" aria-hidden />{c}</li>)}
            </ul>
          </Card>
          {related.length > 0 && (
            <Card>
              <h2 className="font-display text-2xl text-navy-900">Related courses</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {related.map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} className="inline-block rounded-full bg-navy-50 px-4 py-2 text-sm font-bold text-navy-800 hover:bg-navy-100">{c.name}</Link></li>)}
              </ul>
            </Card>
          )}
        </>
      }
      aside={
        <Card>
          <h2 className="font-display text-xl text-navy-900">Need help planning?</h2>
          <p className="mt-2 text-sm text-navy-700/80">A counsellor can explain how this exam fits your goals and which colleges accept it.</p>
          <Button href="/contact#enquiry" className="mt-5 w-full">Free counselling</Button>
        </Card>
      }
    />
  );
}
