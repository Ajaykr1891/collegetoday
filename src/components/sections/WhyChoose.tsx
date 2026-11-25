import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { whyChoose } from "@/data/content";
import { images } from "@/data/site";

export function WhyChoose() {
  return (
    <Section tone="navy" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-navy-500/25 blur-3xl" />
      <div className="relative grid items-center gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] ring-1 ring-white/15">
            <Image src={images.counselling} alt="A counsellor-style discussion between two students over a book" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-white/95 p-5 text-navy-900 backdrop-blur">
              <p className="font-display text-lg leading-snug">&ldquo;Right guidance early saves months of confusion.&rdquo;</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-saffron-700">Our counselling approach</p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            invert
            align="left"
            eyebrow="Why College Today"
            title="Guidance built around you, not around a brochure"
            description="Clear, honest counselling so every student and parent can decide with clarity."
          />
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {whyChoose.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 70}>
                  <div className="flex gap-4">
                    <span className="font-display text-sm text-saffron-400">{String(i + 1).padStart(2, "0")}</span>
                    <div className="border-t border-white/15 pt-3">
                      <h3 className="font-display text-lg text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy-200">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
