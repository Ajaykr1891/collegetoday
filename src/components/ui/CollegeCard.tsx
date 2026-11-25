import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, MapPin } from "lucide-react";
import type { College } from "@/types";

const initials = (name: string) =>
  name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

export function CollegeCard({ college }: { college: College }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
        {college.image ? (
          <Image
            src={college.image}
            alt={`${college.name} (sample image)`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,rgba(36,107,206,0.55),transparent_60%)]">
            <span className="font-display text-6xl text-white/25">{initials(college.name)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-900">{college.type}</span>
          {college.sample && (
            <span className="rounded-full bg-saffron-500 px-3 py-1 text-xs font-bold text-navy-950">Sample listing</span>
          )}
        </div>
        <p className="absolute bottom-4 left-4 flex items-center gap-1.5 text-sm font-semibold text-white">
          <MapPin className="h-4 w-4 text-saffron-400" aria-hidden />
          {college.city}, {college.state}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl leading-tight text-navy-900">
          <Link href={`/colleges/${college.slug}`} className="hover:text-navy-500 hover:underline">{college.name}</Link>
        </h3>
        {college.focus && <p className="mt-2 text-sm text-navy-700/80">{college.focus}</p>}
        {college.courses.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {college.courses.slice(0, 4).map((c) => (
              <span key={c} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">{c}</span>
            ))}
          </div>
        )}
        {college.source && <p className="mt-4 text-xs text-navy-500">Source: {college.source}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-navy-100 pt-5">
          {college.website ? (
            <a href={college.website} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 text-xs font-semibold text-navy-500 hover:text-navy-900">
              Official site <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          ) : (
            <p className="text-xs text-navy-500">Fees &amp; seats: ask a counsellor</p>
          )}
          <Link href="/contact#enquiry" className="inline-flex items-center gap-1 text-sm font-bold text-navy-900 transition hover:text-saffron-700">
            Enquire <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
