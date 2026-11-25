"use client";

import { useState } from "react";
import Link from "next/link";
import { MonthCalendar, type CalendarEvent } from "@/components/ui/MonthCalendar";
import { SelectInput } from "@/components/ui/Controls";
import { DemoBadge } from "@/components/ui/Demo";
import { Card } from "@/components/ui/Card";
import { PriorityBadge } from "./PriorityBadge";
import { counsellors } from "@/data/demo/admin";
import { demoLeads } from "@/data/demo/leads";
import { formatDate } from "@/lib/format";

const tone = { High: "orange", Medium: "blue", Low: "navy" } as const;

export function FollowUpCalendar() {
  const [who, setWho] = useState("");
  const open = demoLeads.filter((l) => !["LOST", "NOT_INTERESTED", "ADMITTED"].includes(l.status) && (!who || l.counsellor === who));
  const events: CalendarEvent[] = open.map((l) => ({ date: l.followUp, title: `${l.name} · ${l.course}`, tone: tone[l.priority] }));
  const list = [...open].sort((a, b) => a.followUp.localeCompare(b.followUp));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm text-navy-600">Follow-ups for open leads <DemoBadge /></p>
        <div className="w-full sm:w-60">
          <SelectInput aria-label="Filter by counsellor" value={who} onChange={(e) => setWho(e.target.value)}>
            <option value="">All counsellors</option>
            {counsellors.map((c) => <option key={c.id}>{c.name}</option>)}
          </SelectInput>
        </div>
      </div>
      <MonthCalendar label="Follow-up calendar (demo)" events={events} initialYear={2026} initialMonth={11} />
      <Card>
        <h2 className="font-display text-xl text-navy-900">All upcoming ({list.length})</h2>
        <ul className="mt-4 divide-y divide-navy-100">
          {list.map((l) => (
            <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
              <span><Link href={`/admin/leads/${l.id}`} className="font-bold text-navy-900 hover:underline">{l.name}</Link> <span className="text-navy-500">· {l.course} · {l.counsellor}</span></span>
              <span className="flex items-center gap-3"><span className="text-navy-700">{formatDate(l.followUp)}</span><PriorityBadge priority={l.priority} /></span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
