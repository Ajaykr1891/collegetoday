import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "./Badge";
import type { Exam } from "@/data/exams";

export function ExamCard({ exam }: { exam: Exam }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-lift">
      <div className="flex items-center gap-2">
        <Badge tone="navy">{exam.level}</Badge>
        <Badge tone="gray">{exam.area}</Badge>
      </div>
      <h3 className="font-display mt-4 text-2xl text-navy-900">{exam.name}</h3>
      <p className="mt-1 text-xs text-navy-500">{exam.fullName}</p>
      <p className="mt-3 text-sm leading-relaxed text-navy-700/80">{exam.summary}</p>
      <p className="mt-4 text-xs text-navy-500">Conducted by: <span className="font-semibold text-navy-800">{exam.conductedBy}</span></p>
      <Link href={`/exams/${exam.slug}`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-navy-900 hover:text-saffron-700">
        View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
      </Link>
    </article>
  );
}
