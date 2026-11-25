"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { EllipsisVertical } from "lucide-react";

export interface MenuItem {
  label: string;
  href?: string;
  onSelect?: () => void;
  danger?: boolean;
}

/**
 * Small action menu ("..." button). Keyboard: Enter/Space/ArrowDown opens,
 * Up/Down moves, Esc closes and returns focus to the button.
 */
export function DropdownMenu({
  label,
  items,
  align = "right",
}: {
  label: string;
  items: MenuItem[];
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[0]?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  function onMenuKey(e: React.KeyboardEvent) {
    const els = itemRefs.current.filter(Boolean) as HTMLElement[];
    const i = els.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") { e.preventDefault(); els[(i + 1) % els.length]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); els[(i - 1 + els.length) % els.length]?.focus(); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); buttonRef.current?.focus(); }
    else if (e.key === "Tab") setOpen(false);
  }

  const itemClass = (danger?: boolean) =>
    clsx(
      "block w-full rounded-xl px-3 py-2 text-left text-sm font-semibold transition hover:bg-navy-50 focus:bg-navy-50 focus:outline-none",
      danger ? "text-danger-700" : "text-navy-800",
    );

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); setOpen(true); } }}
        className="rounded-full p-3 text-navy-600 transition hover:bg-navy-50"
      >
        <EllipsisVertical className="h-5 w-5" aria-hidden />
      </button>
      {open && (
        <div
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKey}
          className={clsx("absolute z-30 mt-1 w-52 rounded-2xl border border-navy-100 bg-white p-1.5 shadow-lift", align === "right" ? "right-0" : "left-0")}
        >
          {items.map((item, i) =>
            item.href ? (
              <Link key={item.label} href={item.href} role="menuitem" ref={(el) => { itemRefs.current[i] = el; }} className={itemClass(item.danger)} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ) : (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                ref={(el) => { itemRefs.current[i] = el; }}
                className={itemClass(item.danger)}
                onClick={() => { item.onSelect?.(); setOpen(false); buttonRef.current?.focus(); }}
              >
                {item.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}
