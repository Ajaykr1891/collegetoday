"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AdBanner, type AdVariant } from "./AdBanner";
import { isLive, type Ad } from "@/data/demo/ads";

const INTERVAL = 6000;

/**
 * Rotates several ads. Rules built in:
 * - pauses on hover and keyboard focus, and when the browser tab is hidden;
 * - never auto-advances for visitors who prefer reduced motion;
 * - has Previous / Next / Pause controls and dots, all usable with a keyboard;
 * - re-checks dates in the browser, so a page built earlier can never keep showing an expired ad.
 */
export function AdCarousel({
  ads,
  advertisers,
  variant = "hero",
  label,
}: {
  ads: Ad[];
  advertisers: Record<string, string>;
  variant?: AdVariant;
  label: string;
}) {
  const [live, setLive] = useState(ads);
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(true); // assume reduced until we know

  useEffect(() => {
    setLive(ads.filter((a) => isLive(a)));
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onMq = () => setReduced(mq.matches);
    const onVis = () => setHidden(document.hidden);
    mq.addEventListener("change", onMq);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [ads]);

  const count = live.length;
  const rotating = count > 1 && !reduced && !userPaused && !hover && !focus && !hidden;

  useEffect(() => {
    if (!rotating) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [rotating, count]);

  if (count === 0) return null;
  const current = Math.min(index, count - 1);
  const ad = live[current];
  const go = (d: number) => setIndex((current + d + count) % count);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <div role="group" aria-roledescription="slide" aria-label={`${current + 1} of ${count}`} aria-live={rotating ? "off" : "polite"}>
        <AdBanner key={ad.id} creative={ad} advertiser={advertisers[ad.advertiserId]} variant={variant} />
      </div>

      {count > 1 && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label="Choose an advertisement">
            {live.map((a, i) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show advertisement ${i + 1} of ${count}`}
                aria-current={i === current}
                className="group flex h-11 items-center px-2"
              >
                <span aria-hidden className={clsx("block h-2.5 rounded-full transition-all", i === current ? "w-7 bg-navy-900" : "w-2.5 bg-navy-200 group-hover:bg-navy-300")} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            {!reduced && (
              <button type="button" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? "Start rotating advertisements" : "Pause rotating advertisements"} className="rounded-full p-3 text-navy-700 hover:bg-navy-50">
                {userPaused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
              </button>
            )}
            <button type="button" onClick={() => go(-1)} aria-label="Previous advertisement" className="rounded-full p-3 text-navy-700 hover:bg-navy-50"><ChevronLeft className="h-5 w-5" aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next advertisement" className="rounded-full p-3 text-navy-700 hover:bg-navy-50"><ChevronRight className="h-5 w-5" aria-hidden /></button>
          </div>
        </div>
      )}
    </div>
  );
}
