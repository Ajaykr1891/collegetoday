import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { AdSlot } from "@/components/ads/AdSlot";
import { CourseCard } from "@/components/ui/CourseCard";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Courses",
  description: "Explore engineering, management, medical, law, design and more courses with eligibility, duration and career paths.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Programmes"
        title="Courses"
        description="Compare programmes by duration, eligibility and career outcomes, then let our counsellors help you choose."
      />
      <Section>
        <AdSlot placement="P4" contained={false} className="mb-10" />
        <h2 className="sr-only">All courses</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 80}>
              <CourseCard course={c} index={i} detailed />
            </Reveal>
          ))}
        </div>
      </Section>
      <ContactCTA />
    </>
  );
}
