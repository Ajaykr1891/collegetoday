"use client";

import { useId, useState } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

/** Expand/collapse list. `multiple` lets several items stay open together. */
export function Accordion({
  items,
  multiple = false,
  defaultOpenId,
}: {
  items: AccordionItem[];
  multiple?: boolean;
  defaultOpenId?: string;
}) {
  const base = useId();
  const [open, setOpen] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id: string) =>
    setOpen((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : multiple ? [...cur, id] : [id]));

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        return (
          <div key={item.id} className={clsx("rounded-2xl border bg-white transition", isOpen ? "border-navy-900 shadow-card" : "border-navy-100")}>
            <h3>
              <button
                type="button"
                id={`${base}-${item.id}-btn`}
                aria-expanded={isOpen}
                aria-controls={`${base}-${item.id}-panel`}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-navy-900"
              >
                {item.title}
                <ChevronDown className={clsx("h-5 w-5 shrink-0 text-navy-500 transition-transform", isOpen && "rotate-180 text-saffron-500")} aria-hidden />
              </button>
            </h3>
            <div
              id={`${base}-${item.id}-panel`}
              role="region"
              aria-labelledby={`${base}-${item.id}-btn`}
              className={clsx("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <div className="px-5 pb-5 text-sm leading-relaxed text-navy-700/80">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
