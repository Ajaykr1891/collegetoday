import { AdCarousel } from "./AdCarousel";
import { advertisers, eligibleAds, type AdContext, type PlacementId } from "@/data/demo/ads";
import type { AdVariant } from "./AdBanner";

const variantFor: Record<PlacementId, AdVariant> = { P1: "hero", P2: "featured", P3: "inline", P4: "inline" };
const names = Object.fromEntries(advertisers.map((a) => [a.id, a.name]));

/**
 * Drop this where a placement belongs. It shows only ads that are approved, active,
 * inside their dates and matching the page context; otherwise it renders nothing
 * (no empty box). Paid ads always sit in this separate, labelled block and never
 * inside organic lists.
 *
 * DEMO: eligibility runs on sample data here. In production the server decides.
 */
export function AdSlot({
  placement,
  context,
  contained = true,
  className,
}: {
  placement: PlacementId;
  context?: AdContext;
  /** Adds the standard page width and spacing. Turn off when the parent already provides it. */
  contained?: boolean;
  className?: string;
}) {
  const list = eligibleAds(placement, context);
  if (list.length === 0) return null;

  const inner = (
    <aside aria-label="Sponsored content" className={className} data-placement={placement}>
      <AdCarousel ads={list} advertisers={names} variant={variantFor[placement]} label={`Sponsored advertisements, placement ${placement}`} />
    </aside>
  );

  return contained ? <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{inner}</div> : inner;
}
