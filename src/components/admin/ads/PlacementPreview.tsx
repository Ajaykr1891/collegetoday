import { AdBanner, type AdCreative, type AdVariant } from "@/components/ads/AdBanner";
import { DemoBadge } from "@/components/ui/Demo";

/**
 * Shows an ad the way visitors will see it, at desktop and phone width.
 * The banners are not clickable here. Uses saved images only, because files
 * chosen in the form are never uploaded or read.
 */
export function PlacementPreview({
  creative,
  advertiser,
  variant,
}: {
  creative: AdCreative;
  advertiser?: string;
  variant: AdVariant;
}) {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-500">Desktop <DemoBadge /></p>
        <AdBanner creative={creative} advertiser={advertiser} variant={variant} device="desktop" preview />
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-navy-500">Phone (375 px wide)</p>
        <div className="mx-auto w-[375px] max-w-full">
          <AdBanner creative={creative} advertiser={advertiser} variant={variant} device="mobile" preview />
        </div>
      </div>
    </div>
  );
}
