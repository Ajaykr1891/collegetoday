"use client";

import { useState } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CalendarEvent {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  tone?: "navy" | "orange" | "blue";
}

const tones = { navy: "bg-navy-900 text-white", orange: "bg-saffron-100 text-saffron-700", blue: "bg-navy-500/10 text-navy-600" } as const;
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthName = (y: number, m: number) =>
  new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(y, m, 1)));

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Month grid with previous/next/today. The starting month is passed in (never
 * "now") so the server and browser always render the same first view.
 * On phones the grid is replaced by a day-by-day list for readability.
 */
export function MonthCalendar({
  events,
  initialYear,
  initialMonth,
  label,
}: {
  events: CalendarEvent[];
  initialYear: number;
  /** 0 = January */
  initialMonth: number;
  label: string;
}) {
  const [view, setView] = useState({ y: initialYear, m: initialMonth });

  const step = (delta: number) =>
    setView(({ y, m }) => {
      const d = new Date(Date.UTC(y, m + delta, 1));
      return { y: d.getUTCFullYear(), m: d.getUTCMonth() };
    });

  const first = new Date(Date.UTC(view.y, view.m, 1));
  const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7; // Monday first
  const cells = Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, i) => i - offset + 1);
  const iso = (d: number) => `${view.y}-${pad(view.m + 1)}-${pad(d)}`;
  const byDay = (d: number) => events.filter((e) => e.date === iso(d));
  const monthEvents = events.filter((e) => e.date.startsWith(`${view.y}-${pad(view.m + 1)}`)).sort((a, b) => a.date.localeCompare(b.date));

  const goToday = () => {
    const now = new Date();
    setView({ y: now.getFullYear(), m: now.getMonth() });
  };

  return (
    <section aria-label={label}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-navy-900" aria-live="polite">{monthName(view.y, view.m)}</h2>
        <div className="flex items-center gap-2">
          <button type="button" onClick={goToday} className="rounded-full border border-navy-900/15 px-4 py-3 text-xs font-bold text-navy-900 hover:bg-navy-50">Today</button>
          <button type="button" onClick={() => step(-1)} aria-label="Previous month" className="rounded-full p-3 text-navy-800 hover:bg-navy-50"><ChevronLeft className="h-5 w-5" aria-hidden /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next month" className="rounded-full p-3 text-navy-800 hover:bg-navy-50"><ChevronRight className="h-5 w-5" aria-hidden /></button>
        </div>
      </div>

      {/* Tablet and up: grid */}
      <div className="mt-5 hidden overflow-hidden rounded-3xl bg-white shadow-card md:block">
        <div className="grid grid-cols-7 border-b border-navy-100 bg-navy-50 text-center text-xs font-bold uppercase tracking-wider text-navy-600">
          {weekdays.map((w) => <div key={w} className="py-3">{w}</div>)}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((d, i) => {
            const inMonth = d >= 1 && d <= days;
            const list = inMonth ? byDay(d) : [];
            return (
              <div key={i} className={clsx("min-h-24 border-b border-r border-navy-100 p-2", !inMonth && "bg-navy-50/50")}>
                {inMonth && <span className="text-xs font-bold text-navy-700">{d}</span>}
                <ul className="mt-1 space-y-1">
                  {list.map((e) => (
                    <li key={e.title} className={clsx("rounded-md px-1.5 py-1 text-[11px] font-semibold leading-tight", tones[e.tone ?? "blue"])}>{e.title}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* All sizes: agenda (the only view on phones) */}
      <div className="mt-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-navy-500">This month</h3>
        {monthEvents.length ? (
          <ul className="mt-3 divide-y divide-navy-100 rounded-3xl bg-white shadow-card">
            {monthEvents.map((e) => (
              <li key={`${e.date}-${e.title}`} className="flex items-center gap-4 px-5 py-4">
                <span className="font-display w-12 text-center text-xl text-navy-900">{Number(e.date.slice(8))}</span>
                <span className="text-sm font-semibold text-navy-800">{e.title}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 rounded-3xl border border-dashed border-navy-200 bg-white px-5 py-8 text-center text-sm text-navy-600">Nothing listed for this month.</p>
        )}
      </div>
    </section>
  );
}
