import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { DetailPage } from "@/components/templates/DetailPage";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { admissionGuides, getAdmissionGuide } from "@/data/admission";
import { getExam } from "@/data/exams";

type Props = { params: Promise<{ level: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => admissionGuides.map((g) => ({ level: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level } = await params;
  const guide = getAdmissionGuide(level);
  return guide ? { title: guide.title, description: guide.intro } : {};
}

export default async function AdmissionLevelPage({ params }: Props) {
  const { level } = await params;
  const guide = getAdmissionGuide(level);
  if (!guide) notFound();
  const examList = guide.examSlugs.map(getExam).filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <DetailPage
      eyebrow={guide.who}
      title={guide.title}
      description={guide.intro}
      crumbs={[{ label: "Home", href: "/" }, { label: "Admission Process", href: "/admission-process" }, { label: guide.title }]}
      main={
        <>
          <Alert variant="info" title="General guidance">
            Rules, dates, documents and fees differ by institution and year. Confirm every detail with the institution or the exam&apos;s official notice.
          </Alert>
          <AdSlot placement="P4" contained={false} />
          <Card>
            <h2 className="font-display text-2xl text-navy-900">Step by step</h2>
            <ol className="mt-6 space-y-6">
              {guide.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm text-white">{i + 1}</span>
                  <div>
                    <h3 className="font-display text-lg text-navy-900">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-700/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
          <Card>
            <h2 className="font-display text-2xl text-navy-900">Documents commonly asked for</h2>
            <ul className="mt-4 grid gap-3 text-sm text-navy-800 sm:grid-cols-2">
              {guide.documents.map((d) => <li key={d} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron-500" aria-hidden />{d}</li>)}
            </ul>
          </Card>
          {examList.length > 0 && (
            <Card>
              <h2 className="font-display text-2xl text-navy-900">Entrance exams to know about</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {examList.map((e) => <li key={e.slug}><Link href={`/exams/${e.slug}`} className="inline-block rounded-full bg-navy-50 px-4 py-2 text-sm font-bold text-navy-800 hover:bg-navy-100">{e.name}</Link></li>)}
              </ul>
            </Card>
          )}
          <Card>
            <h2 className="font-display text-2xl text-navy-900">Sensible habits</h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-800">
              {guide.tips.map((t) => <li key={t} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-navy-500" aria-hidden />{t}</li>)}
            </ul>
          </Card>
        </>
      }
      aside={
        <>
          <Card>
            <p className="text-xs font-bold uppercase tracking-wider text-navy-500">Common courses</p>
            <div className="mt-3 flex flex-wrap gap-2">{guide.courseExamples.map((c) => <Badge key={c} tone="gray">{c}</Badge>)}</div>
            <Button href="/courses" variant="ghost" className="mt-5 w-full">Browse courses</Button>
          </Card>
          <Card>
            <h2 className="font-display text-xl text-navy-900">Talk to a counsellor</h2>
            <p className="mt-2 text-sm text-navy-700/80">Get a plan for your marks, interests and budget. The first session is free.</p>
            <Button href="/contact#enquiry" className="mt-5 w-full">Free counselling</Button>
          </Card>
        </>
      }
    />
  );
}
