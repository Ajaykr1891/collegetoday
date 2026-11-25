import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Eye, Target } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { images } from "@/data/site";
import { values } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about College Today, an education counselling team helping students find the right college across India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="About Us"
        description="We're a team of education counsellors who believe every student deserves honest guidance when choosing a college."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
              <Image src={images.about} alt="Students studying together in a classroom" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading align="left" eyebrow="Our Story" title="Built to take the confusion out of admissions" />
            <p className="mt-5 leading-relaxed text-navy-600">
              College Today exists because choosing a college is one of the biggest decisions in a student&apos;s life,
              and too many students make it with little more than advertisements and guesswork. We offer
              personalised, transparent counselling to change that.
            </p>
            <p className="mt-4 leading-relaxed text-navy-600">
              Our counsellors help students and parents across India explore engineering, management, medical,
              law, design and more, compare options and apply with confidence.
            </p>
            <ul className="mt-6 space-y-3">
              {["Personalised one-on-one counselling", "Help comparing colleges, courses and eligibility", "Support from shortlisting to enrolment"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-navy-700">
                  <CheckCircle2 className="h-5 w-5 text-saffron-500" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: "To give every student clear, honest and accessible admission guidance." },
            { icon: Eye, title: "Our Vision", text: "To be a trusted education counselling name where every student finds a college that fits their goals." },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-saffron-400">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h2 className="font-display text-2xl font-semibold text-navy-900">{title}</h2>
                <p className="mt-3 leading-relaxed text-navy-600">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </Section>

      <Section>
        <SectionHeading eyebrow="Our Values" title="What we stand for" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-navy-100 p-7">
                <span aria-hidden className="font-display text-4xl font-semibold text-saffron-300">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <WhyChoose />
      <ContactCTA />
    </>
  );
}
