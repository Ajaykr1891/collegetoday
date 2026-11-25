import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { courseLevels } from "@/data/courses";

export function CourseLevels() {
  return (
    <Section tone="soft" className="mt-14 sm:mt-20">
      <SectionHeading
        eyebrow="Course Levels"
        title="Start with the level that fits you"
        description="Not sure where you stand? Pick a level to explore courses, or ask a counsellor. Eligibility and duration vary by institution."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {courseLevels.map((l, i) => (
          <Reveal key={l.code} delay={i * 90}>
            <Link
              href="/courses"
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-navy-900 p-8 text-white transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="font-display absolute -right-3 -top-6 text-[8rem] leading-none text-white/[0.06] transition group-hover:text-saffron-500/20" aria-hidden>
                {l.code}
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">{l.who}</p>
              <h3 className="font-display relative mt-3 text-3xl">{l.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-navy-200">{l.description}</p>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {l.examples.map((e) => (
                  <li key={e} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-navy-100">{e}</li>
                ))}
              </ul>
              <span className="relative mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold text-saffron-400">
                Explore courses <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
