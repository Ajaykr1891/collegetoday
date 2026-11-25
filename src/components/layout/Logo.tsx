import Link from "next/link";
import clsx from "clsx";

/** Monogram + wordmark. `light` = for use over dark backgrounds. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="College Today home">
      <span
        className={clsx(
          "relative flex h-11 w-11 items-center justify-center rounded-xl font-display text-lg font-extrabold tracking-tight transition",
          light ? "bg-white text-navy-900" : "bg-navy-900 text-white",
        )}
      >
        CT
        <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-saffron-500" aria-hidden />
      </span>
      <span className="leading-none">
        <span className={clsx("block font-display text-xl font-extrabold tracking-tight", light ? "text-white" : "text-navy-900")}>
          College <span className="text-saffron-500">Today</span>
        </span>
        <span className={clsx("mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em]", light ? "text-navy-300" : "text-navy-500")}>
          Education Counselling
        </span>
      </span>
    </Link>
  );
}
