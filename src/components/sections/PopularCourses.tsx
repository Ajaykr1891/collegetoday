import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CourseCard } from "@/components/ui/CourseCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { popularCourses } from "@/data/courses";

export function PopularCourses() {
  return (
    <Section id="courses">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          align="left"
          eyebrow="Course Discovery"
          title="Find the course that fits your future"
          description="Explore popular programmes, what they involve and who they suit, then talk to a counsellor about the right path."
        />
        <Button href="/courses" variant="ghost" className="self-start lg:self-auto">
          View all courses <ArrowRight className="h-4 w-4" aria-hidden />
        </Button>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {popularCourses.map((c, i) => (
          <Reveal key={c.slug} delay={i * 80}>
            <CourseCard course={c} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
