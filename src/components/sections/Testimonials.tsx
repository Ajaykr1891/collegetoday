import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Student Voices · Demo"
        title="What students and parents may say"
        description="Demo content: these are placeholder testimonials, not real students. Genuine, consented reviews will replace them."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <figure className="relative flex h-full flex-col rounded-3xl border border-navy-100 bg-navy-50 p-8">
              <Quote className="h-9 w-9 text-saffron-500" aria-hidden />
              <blockquote className="font-display mt-5 flex-1 text-xl font-bold leading-snug tracking-tight text-navy-900">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-navy-200 pt-5">
                <span className="font-display flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-sm text-white" aria-hidden>
                  {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </span>
                <div>
                  <p className="text-sm font-bold text-navy-900">{t.name}</p>
                  <p className="text-xs text-navy-500">{t.course}</p>
                </div>
                <span className="ml-auto rounded-full bg-saffron-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-saffron-700">Demo</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
