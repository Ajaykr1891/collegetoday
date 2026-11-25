import { MapPin, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { collegeStates } from "@/data/colleges";

/**
 * Homepage search box. It is a plain form that opens the Colleges page with the
 * search filled in (works even without JavaScript). Results come from the
 * listings on /colleges, which are source-labelled and not verified.
 */
export function CollegeSearch() {
  return (
    <section aria-labelledby="college-search-title" className="bg-white pt-14 sm:pt-20">
      <Container>
        <div className="rounded-[2rem] border border-navy-100 bg-navy-50 p-6 sm:p-10">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-saffron-700">
            <span className="h-0.5 w-8 bg-saffron-500" aria-hidden /> Find your college
          </p>
          <h2 id="college-search-title" className="font-display mt-3 text-balance text-2xl text-navy-900 sm:text-4xl">
            Search colleges and universities across India
          </h2>

          <form action="/colleges" method="get" role="search" className="mt-7 grid gap-3 lg:grid-cols-[1fr_16rem_auto]">
            <div className="relative">
              <label htmlFor="home-search-q" className="sr-only">College, city or course</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-500" aria-hidden />
              <input
                id="home-search-q"
                name="q"
                type="search"
                placeholder="College, city or course (e.g. Patna, MBA)"
                className="w-full rounded-full border border-transparent bg-white py-4 pl-12 pr-5 text-sm font-medium text-navy-900 shadow-card placeholder:font-normal placeholder:text-navy-500 focus:border-navy-500 focus:outline-none focus:ring-4 focus:ring-navy-500/15"
              />
            </div>
            <div className="relative">
              <label htmlFor="home-search-state" className="sr-only">State</label>
              <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-500" aria-hidden />
              <select
                id="home-search-state"
                name="state"
                defaultValue=""
                className="w-full appearance-none rounded-full border border-transparent bg-white py-4 pl-12 pr-5 text-sm font-medium text-navy-900 shadow-card focus:border-navy-500 focus:outline-none focus:ring-4 focus:ring-navy-500/15"
              >
                <option value="">All states</option>
                {collegeStates.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-saffron-500 px-8 py-4 text-[15px] font-bold text-navy-950 shadow-[0_10px_24px_-8px_rgba(255,138,36,0.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-saffron-400"
            >
              <Search className="h-4 w-4" aria-hidden /> Search
            </button>
          </form>

          <p className="mt-4 text-xs text-navy-500">
            Listings are based on UGC&apos;s published university lists and are not verified by College Today.
            Always confirm details with the institution.
          </p>
        </div>
      </Container>
    </section>
  );
}
