import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/types";

export function CourseCard({
  course,
  index,
  detailed = false,
}: {
  course: Course;
  index?: number;
  detailed?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-lift">
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-saffron-500 transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
      {index !== undefined && (
        <span aria-hidden className="font-display text-5xl text-navy-100 transition group-hover:text-saffron-200">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <h3 className="font-display mt-4 text-2xl leading-tight text-navy-900"><Link href={`/courses/${course.slug}`} className="hover:text-navy-500 hover:underline">{course.name}</Link></h3>
      <p className="mt-3 text-sm leading-relaxed text-navy-700/80">{course.short}</p>

      <dl className="mt-5 space-y-2 border-t border-navy-100 pt-5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-navy-500">Duration</dt>
          <dd className="text-right font-semibold text-navy-900">{course.duration}</dd>
        </div>
        {detailed && (
          <div className="flex justify-between gap-4">
            <dt className="shrink-0 text-navy-500">Eligibility</dt>
            <dd className="text-right font-semibold text-navy-900">{course.eligibility}</dd>
          </div>
        )}
      </dl>

      {detailed && (
        <div className="mt-5 flex flex-wrap gap-2">
          {course.careers.map((c) => (
            <span key={c} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">{c}</span>
          ))}
        </div>
      )}

      <Link href="/contact#enquiry" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-navy-900 transition hover:text-saffron-700">
        Get guidance
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-white transition group-hover:bg-saffron-500 group-hover:text-navy-950">
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </Link>
    </article>
  );
}
