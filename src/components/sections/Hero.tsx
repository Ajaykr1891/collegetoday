import Image from "next/image";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { images, stats } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {/* Layered background: campus photo, navy wash, soft light */}
      <Image src={images.campus} alt="" fill priority sizes="100vw" className="object-cover opacity-[0.18] mix-blend-luminosity" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(36,107,206,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(255,138,36,0.12),transparent_45%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-transparent to-navy-950/60" />

      <Container className="relative grid items-center gap-14 pb-16 pt-32 sm:pt-36 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-48">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">
            <span className="h-0.5 w-8 bg-saffron-500" aria-hidden /> Education Counselling · All India
          </p>
          <h1 className="font-display mt-6 text-balance text-[2.6rem] leading-[1.04] sm:text-6xl xl:text-7xl">
            Your Dream College, <span className="text-saffron-500">Our Guidance!</span>
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-navy-200">
            Choosing a college shapes your future. College Today gives students across India personal
            counselling to pick the right course, shortlist suitable colleges, and apply with confidence.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/colleges" size="lg">
              Explore Colleges <ArrowRight className="h-5 w-5 transition group-hover/btn:translate-x-1" aria-hidden />
            </Button>
            <Button href="/contact#enquiry" variant="outline" size="lg">
              <PhoneCall className="h-5 w-5" aria-hidden /> Free Counselling
            </Button>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-navy-100">
            {["Personalised guidance", "Application assistance", "Students across India"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-saffron-400" aria-hidden /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Image composition */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/15">
            <Image
              src={images.heroMain}
              alt="A smiling Indian graduate adjusting his cap"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent" />
          </div>
          <div className="absolute -left-4 bottom-8 hidden w-44 overflow-hidden rounded-2xl shadow-xl ring-4 ring-navy-900 sm:block lg:-left-10 lg:w-52">
            <div className="relative aspect-[4/3]">
              <Image src={images.heroSecondary} alt="Students studying together" fill sizes="220px" className="object-cover" />
            </div>
          </div>
          <div className="absolute -right-2 top-8 rounded-2xl bg-white px-5 py-4 text-navy-900 shadow-xl sm:-right-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-saffron-700">First session</p>
            <p className="font-display text-xl">Free counselling</p>
          </div>
        </div>
      </Container>

      <div className="relative border-t border-white/10 bg-navy-950/40 backdrop-blur-sm">
        <Container>
          <dl className="grid grid-cols-2 divide-white/10 py-6 sm:grid-cols-4 sm:divide-x">
            {stats.map((s) => (
              <div key={s.label} className="px-2 py-3 sm:px-8 sm:py-1 first:sm:pl-0">
                <dt className="font-display text-2xl text-white">{s.value}</dt>
                <dd className="mt-0.5 text-xs text-navy-200">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
