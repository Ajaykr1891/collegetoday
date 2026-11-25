import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { admissionSteps } from "@/data/content";

export function AdmissionSteps({ showCta = true }: { showCta?: boolean }) {
  return (
    <Section>
      <SectionHeading
        eyebrow="Admission Journey"
        title="Four clear steps from first call to first day"
        description="A guided path so you always know what happens next."
      />
      <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {admissionSteps.map((s, i) => (
          <li key={s.title} className="relative lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <Reveal delay={i * 100}>
              <div className="flex items-center gap-4">
                <span className="font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy-900 text-lg text-white ring-8 ring-navy-50">
                  {i + 1}
                </span>
                {i < admissionSteps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-navy-900/30 to-transparent lg:block" aria-hidden />
                )}
              </div>
              <h3 className="font-display mt-6 text-xl text-navy-900">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-700/80">{s.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
      {showCta && (
        <div className="mt-14 text-center">
          <Button href="/admission-process" variant="ghost">See the full process</Button>
        </div>
      )}
    </Section>
  );
}
