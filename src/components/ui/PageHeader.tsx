import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./Container";
import type { Crumb } from "./Breadcrumbs";
import { images } from "@/data/site";

/** Image-led banner used at the top of every inner page. */
export function PageHeader({
  title,
  description,
  eyebrow,
  crumbs,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  /** Full trail for deep pages. Default: Home > title. */
  crumbs?: Crumb[];
}) {
  const trail: Crumb[] = crumbs ?? [{ label: "Home", href: "/" }, { label: title }];
  return (
    <div className="relative overflow-hidden bg-navy-900 pb-16 pt-36 text-white sm:pb-24 lg:pt-48">
      <Image src={images.campus} alt="" fill priority sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-navy-500/30 blur-3xl" />
      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-navy-200">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                  {c.href && !last ? <Link href={c.href} className="inline-block py-2.5 hover:text-white">{c.label}</Link> : <span aria-current={last ? "page" : undefined} className={last ? "text-saffron-400" : undefined}>{c.label}</span>}
                  {!last && <ChevronRight className="h-4 w-4" aria-hidden />}
                </li>
              );
            })}
          </ol>
        </nav>
        {eyebrow && (
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">
            <span className="h-0.5 w-8 bg-saffron-500" aria-hidden /> {eyebrow}
          </p>
        )}
        <h1 className="font-display max-w-3xl text-balance text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">{description}</p>
      </Container>
    </div>
  );
}
