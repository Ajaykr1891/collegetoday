import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ListingPage } from "@/components/templates/ListingPage";
import { Alert } from "@/components/ui/Alert";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Colleges by Course",
  description: "Choose a course area and see how College Today can help you find suitable colleges.",
};

export default function CollegesByCoursePage() {
  return (
    <ListingPage
      eyebrow="Explore"
      title="Colleges by Course"
      description="Pick a course area. Course-wise college data is being prepared, so these pages currently show DEMO listings and counsellor help."
    >
      <Alert variant="info" className="mb-8">
        The imported university lists do not include course details yet. Until verified course data is added, a counsellor can shortlist colleges for you.
      </Alert>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/colleges/course/${c.slug}`}
              className="group flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <span>
                <span className="block font-display text-lg text-navy-900">{c.name}</span>
                <span className="text-xs text-navy-500">{c.duration}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-navy-300 transition group-hover:text-saffron-500" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </ListingPage>
  );
}
