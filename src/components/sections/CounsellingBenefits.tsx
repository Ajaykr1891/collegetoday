import { CalendarCheck, Compass, Scale, Users, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { counsellingBenefits } from "@/data/content";

const icons: Record<(typeof counsellingBenefits)[number]["icon"], LucideIcon> = {
  compass: Compass,
  scale: Scale,
  calendar: CalendarCheck,
  family: Users,
};

export function CounsellingBenefits() {
  return (
    <Section tone="blue">
      <SectionHeading
        eyebrow="Counselling Benefits"
        title="What professional counselling gives you"
        description="The right guidance early can save months of confusion and help you choose with confidence."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {counsellingBenefits.map((b, i) => {
          const Icon = icons[b.icon];
          return (
            <Reveal key={b.title} delay={i * 80}>
              <div className="h-full rounded-3xl bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <Icon className="h-7 w-7 text-navy-500" aria-hidden />
                <h3 className="font-display mt-6 text-lg leading-snug text-navy-900">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{b.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-12 text-center">
        <Button href="/contact#enquiry">Book Free Counselling</Button>
      </div>
    </Section>
  );
}
