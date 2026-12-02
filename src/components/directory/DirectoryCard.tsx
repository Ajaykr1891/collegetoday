import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DemoBadge } from "@/components/ui/Demo";
import { VerificationBadge } from "./VerificationBadge";
import { NotProvided } from "./NotProvided";
import { formatDate, lowestFee } from "@/data/directory/queries";
import { formatInr } from "@/lib/format";
import type { DirectoryCollege } from "@/types/directory";

const initials = (name: string) =>
  name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w) && w.toLowerCase() !== "sample").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

/** Organic listing card. Shows facts only: no stars, scores or "top" labels, and nothing here is paid placement. */
export function DirectoryCard({ college }: { college: DirectoryCollege }) {
  const fee = lowestFee(college);
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative flex h-28 items-center bg-navy-900 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(36,107,206,0.55),transparent_60%)]" aria-hidden />
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 font-display text-xl text-white" aria-hidden>
          {initials(college.name)}
        </span>
        <div className="relative ml-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-900">{college.kind}</span>
          {college.isDemo && <DemoBadge className="self-center" />}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg leading-tight text-navy-900">
          <Link href={`/college/${college.slug}`} className="hover:text-navy-500 hover:underline">{college.name}</Link>
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-navy-700">
          <MapPin className="h-4 w-4 shrink-0 text-saffron-700" aria-hidden />
          {college.city}, {college.state}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge tone="blue">{college.ownership}</Badge>
          <VerificationBadge status={college.verification.status} demo={college.isDemo} />
        </div>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Courses">
          {college.courses.slice(0, 4).map((c) => (
            <li key={c.name} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">{c.name}</li>
          ))}
          {college.courses.length > 4 && <li className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">+{college.courses.length - 4} more</li>}
        </ul>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div><dt className="font-bold uppercase tracking-wider text-navy-600">Fees</dt><dd className="mt-0.5 text-navy-800">{fee === null ? <NotProvided /> : `From ${formatInr(fee)} a year`}</dd></div>
          <div><dt className="font-bold uppercase tracking-wider text-navy-600">Updated</dt><dd className="mt-0.5 text-navy-800">{formatDate(college.updatedOn)}</dd></div>
        </dl>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-navy-100 pt-5">
          <Link href={`/college/${college.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-navy-900 transition hover:text-saffron-700">
            View profile <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href={`/college/${college.slug}#enquiry`} className="text-sm font-semibold text-navy-500 underline-offset-4 hover:underline">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
