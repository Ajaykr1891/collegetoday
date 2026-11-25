import { getImageProps } from "next/image";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { SponsoredLabel } from "./SponsoredLabel";
import { formatDate } from "@/lib/format";
import type { Ad } from "@/data/demo/ads";

export type AdVariant = "hero" | "featured" | "inline";

/** The parts of an ad a banner needs. The admin preview passes unsaved form values. */
export type AdCreative = Pick<Ad, "headline" | "description" | "destinationUrl" | "desktopImage" | "mobileImage" | "startDate" | "endDate">;

const sizes: Record<AdVariant, string> = {
  hero: "min-h-[17rem] sm:min-h-[18rem] lg:min-h-[20rem]",
  featured: "min-h-[15rem] sm:min-h-[14rem]",
  inline: "min-h-[11rem] sm:min-h-[9rem]",
};

/**
 * One paid banner. Clickable as a whole, carries the Sponsored label, shows the
 * end date, and uses separate desktop and mobile pictures when they exist.
 */
export function AdBanner({
  creative,
  advertiser,
  variant = "hero",
  showDates = true,
  device,
  preview = false,
  className,
}: {
  creative: AdCreative;
  advertiser?: string;
  variant?: AdVariant;
  showDates?: boolean;
  /** Admin previews: force the desktop or mobile picture instead of choosing by screen width. */
  device?: "desktop" | "mobile";
  /** Admin previews: render as a non-clickable block so staff never leave the form by accident. */
  preview?: boolean;
  className?: string;
}) {
  const external = /^https?:\/\//i.test(creative.destinationUrl);
  const desktop = creative.desktopImage ?? creative.mobileImage;
  const mobile = creative.mobileImage ?? creative.desktopImage;

  let picture: React.ReactNode = null;
  if (device && (device === "mobile" ? mobile : desktop)) {
    const { props } = getImageProps({ alt: "", fill: true, sizes: "100vw", src: (device === "mobile" ? mobile : desktop) as string });
    // eslint-disable-next-line @next/next/no-img-element
    picture = <img {...props} alt="" className="object-cover" />;
  } else if (desktop && mobile) {
    const common = { alt: "", fill: true, sizes: "(min-width: 768px) 1200px, 100vw" } as const;
    const { props: d } = getImageProps({ ...common, src: desktop });
    const { props: { srcSet: mobileSet, ...rest } } = getImageProps({ ...common, src: mobile });
    picture = (
      <picture>
        <source media="(min-width: 768px)" srcSet={d.srcSet} />
        <source media="(max-width: 767px)" srcSet={mobileSet} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...rest} alt="" className="object-cover" />
      </picture>
    );
  }

  const Wrapper = preview ? "div" : "a";
  const linkProps = preview ? {} : { href: creative.destinationUrl, rel: "sponsored noopener noreferrer", ...(external ? { target: "_blank" } : {}) };
  return (
    <Wrapper
      {...linkProps}
      className={clsx("group relative isolate flex overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-600 text-white shadow-card transition duration-300 hover:shadow-lift", sizes[variant], className)}
    >
      {picture}
      <span className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-navy-900/20" aria-hidden />
      <span className="absolute left-4 top-4 z-10"><SponsoredLabel /></span>
      <span className="relative z-10 mt-auto flex w-full flex-col gap-2 p-5 pt-16 sm:max-w-2xl sm:p-8 sm:pt-16">
        {advertiser && <span className="text-xs font-bold uppercase tracking-wider text-saffron-300">{advertiser}</span>}
        <span className="font-display text-xl leading-tight sm:text-3xl">
          <span className="sr-only">Sponsored: </span>
          {creative.headline}
        </span>
        <span className={clsx("text-sm leading-relaxed text-navy-100 sm:text-base", variant === "inline" && "hidden sm:block")}>{creative.description}</span>
        <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-navy-900 transition group-hover:bg-saffron-400">
            Learn more <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
          {showDates && <span className="text-xs text-navy-200">Sponsored until {formatDate(creative.endDate)}</span>}
        </span>
      </span>
    </Wrapper>
  );
}
