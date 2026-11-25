import type { Metadata } from "next";
import { ListingPage } from "@/components/templates/ListingPage";
import { ExamCard } from "@/components/ui/ExamCard";
import { Alert } from "@/components/ui/Alert";
import { exams } from "@/data/exams";

export const metadata: Metadata = {
  title: "Entrance Exams",
  description: "Major national entrance exams for UG and PG admission, with what each is used for and what to check officially.",
};

export default function ExamsPage() {
  return (
    <ListingPage
      eyebrow="Exams"
      title="Entrance Exams"
      description="A guide to major national entrance exams. We explain what each exam is for; dates and rules come from the official notice."
    >
      <Alert variant="warning" title="Always check the official notice" className="mb-8">
        Exam dates, eligibility, pattern, syllabus and fees change every year, and the conducting body can change. College Today does not publish these details, so confirm everything on the exam&apos;s official website.
      </Alert>
      {(["UG", "PG"] as const).map((level) => (
        <section key={level} className="mb-12 last:mb-0" aria-labelledby={`exams-${level}`}>
          <h2 id={`exams-${level}`} className="font-display mb-5 text-2xl text-navy-900">{level === "UG" ? "Undergraduate entrance exams" : "Postgraduate entrance exams"}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {exams.filter((e) => e.level === level).map((e) => <ExamCard key={e.slug} exam={e} />)}
          </div>
        </section>
      ))}
    </ListingPage>
  );
}
