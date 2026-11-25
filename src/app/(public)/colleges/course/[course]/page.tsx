import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/templates/ListingPage";
import { CollegeCard } from "@/components/ui/CollegeCard";
import { DemoNotice } from "@/components/ui/Demo";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { courses } from "@/data/courses";
import { demoCollegesForCourse } from "@/data/college-queries";

type Props = { params: Promise<{ course: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ course: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course: slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  return course ? { title: `Colleges for ${course.name}`, robots: { index: false } } : {};
}

export default async function CollegesForCoursePage({ params }: Props) {
  const { course: slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();
  const demo = course.searchTerms.flatMap((t) => demoCollegesForCourse(t));
  const unique = demo.filter((c, i) => demo.findIndex((x) => x.slug === c.slug) === i);

  return (
    <ListingPage
      eyebrow="Colleges by course"
      title={`Colleges for ${course.name}`}
      description="Verified course-wise listings are not available yet. Below is a layout preview with DEMO colleges, and a counsellor can shortlist real options for you."
    >
      <div className="mb-8"><DemoNotice>These are fictional sample colleges that show how course pages will look. They are not real institutions.</DemoNotice></div>
      <h2 className="sr-only">Sample colleges for this course</h2>
      {unique.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {unique.map((c) => <CollegeCard key={c.slug} college={c} />)}
        </div>
      ) : (
        <EmptyState title="No sample listings for this course" description="Ask a counsellor to shortlist colleges for you." action={<Button href="/contact#enquiry">Free counselling</Button>} />
      )}
      <p className="mt-8 text-sm text-navy-600">
        Learn more about this programme on its <Link href={`/courses/${course.slug}`} className="font-semibold text-navy-500 underline">course page</Link>.
      </p>
    </ListingPage>
  );
}
