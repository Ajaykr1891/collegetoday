import clsx from "clsx";
import { Megaphone } from "lucide-react";

/**
 * The one standard marker for paid placements. Every ad must show it, as visible
 * text (never colour alone) and never hidden by the creative.
 */
export function SponsoredLabel({ text = "Sponsored", className }: { text?: "Sponsored" | "Advertisement"; className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-navy-900 shadow", className)}>
      <Megaphone className="h-3 w-3" aria-hidden />
      {text}
    </span>
  );
}
