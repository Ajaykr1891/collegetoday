"use client";

import { useState } from "react";
import { GitCompareArrows, Heart } from "lucide-react";
import clsx from "clsx";

/**
 * Save and Compare buttons for a college profile.
 * DEMO: the choice lives only on this page and is lost on refresh. The live version needs a student
 * account for Save, and Compare will open the comparison tool with this college added.
 */
export function ProfileActions({ name }: { name: string }) {
  const [saved, setSaved] = useState(false);
  const [compare, setCompare] = useState(false);

  const base = "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition";
  const on = "border-navy-900 bg-navy-900 text-white";
  const off = "border-navy-900/15 bg-white text-navy-900 hover:border-navy-900";

  return (
    <div>
      <div className="flex gap-3">
        <button type="button" aria-pressed={saved} onClick={() => setSaved((s) => !s)} className={clsx(base, saved ? on : off)}>
          <Heart className={clsx("h-4 w-4", saved && "fill-current")} aria-hidden /> {saved ? "Marked" : "Save"}
          <span className="sr-only"> {name}</span>
        </button>
        <button type="button" aria-pressed={compare} onClick={() => setCompare((s) => !s)} className={clsx(base, compare ? on : off)}>
          <GitCompareArrows className="h-4 w-4" aria-hidden /> {compare ? "Marked" : "Compare"}
          <span className="sr-only"> {name}</span>
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-navy-600" role="status">
        {saved || compare
          ? "Demo only: this mark stays on this page and is not saved. The live site will keep saved colleges in a student account."
          : "Demo buttons. In the live site, Save needs a student account and Compare opens the comparison tool."}
      </p>
    </div>
  );
}
