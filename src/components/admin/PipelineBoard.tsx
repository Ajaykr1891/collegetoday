"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { PriorityBadge } from "./PriorityBadge";
import { demoLeads, type DemoLead } from "@/data/demo/leads";
import { leadClosed, leadPipeline, statusMap, type StatusKey } from "@/lib/status";

const columns: StatusKey[] = [...leadPipeline, ...leadClosed];

/**
 * Kanban board. Cards can be dragged between columns with a mouse, and every
 * card also has a "Move to" menu so keyboard and screen-reader users (and
 * phones, where dragging is awkward) can do the same. Changes are local only.
 */
export function PipelineBoard() {
  const [leads, setLeads] = useState<DemoLead[]>(demoLeads);
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<StatusKey | null>(null);
  const [announce, setAnnounce] = useState("");

  const move = (id: string, status: StatusKey) => {
    const lead = leads.find((l) => l.id === id);
    if (!lead || lead.status === status) return;
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, status } : l)));
    setAnnounce(`Moved ${lead.name} to ${statusMap[status].label} (demo, not saved).`);
  };

  return (
    <div>
      <p className="mb-4 flex flex-wrap items-center gap-2 text-sm text-navy-600">Sample pipeline <DemoBadge /> Drag cards, or use the Move to menu on each card. Nothing is saved.</p>
      {/* `relative` keeps the hidden (sr-only) labels inside the scroll area instead of stretching the page */}
      <div className="relative -mx-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
        <div className="flex min-w-max gap-4">
          {columns.map((col) => {
            const items = leads.filter((l) => l.status === col);
            const closed = leadClosed.includes(col);
            return (
              <section
                key={col}
                aria-label={`${statusMap[col].label}, ${items.length} leads`}
                onDragOver={(e) => { e.preventDefault(); setOver(col); }}
                onDragLeave={() => setOver((o) => (o === col ? null : o))}
                onDrop={(e) => { e.preventDefault(); if (dragId) move(dragId, col); setDragId(null); setOver(null); }}
                className={clsx("w-72 shrink-0 rounded-3xl p-3 transition", closed ? "bg-navy-100/60" : "bg-white shadow-card", over === col && "ring-2 ring-saffron-500")}
              >
                <h2 className="mb-3 flex items-center justify-between px-2 text-sm font-bold text-navy-900">
                  {statusMap[col].label}
                  <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs text-navy-700">{items.length}</span>
                </h2>
                <ul className="min-h-24 space-y-3">
                  {items.map((l) => (
                    <li
                      key={l.id}
                      draggable
                      onDragStart={() => setDragId(l.id)}
                      onDragEnd={() => { setDragId(null); setOver(null); }}
                      className={clsx("cursor-grab rounded-2xl border border-navy-100 bg-navy-50 p-3 active:cursor-grabbing", dragId === l.id && "opacity-50")}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/admin/leads/${l.id}`} className="text-sm font-bold text-navy-900 hover:underline">{l.name}</Link>
                        <PriorityBadge priority={l.priority} />
                      </div>
                      <p className="mt-1 text-xs text-navy-600">{l.course} · {l.city}</p>
                      <label className="sr-only" htmlFor={`mv-${l.id}`}>Move {l.name} to stage</label>
                      <select
                        id={`mv-${l.id}`}
                        value={l.status}
                        onChange={(e) => move(l.id, e.target.value as StatusKey)}
                        className="mt-3 w-full rounded-lg border border-navy-200 bg-white px-3 py-3 text-sm font-semibold text-navy-800"
                      >
                        {columns.map((c) => <option key={c} value={c}>Move to: {statusMap[c].label}</option>)}
                      </select>
                    </li>
                  ))}
                  {items.length === 0 && <li className="rounded-2xl border border-dashed border-navy-200 p-4 text-center text-xs text-navy-500">Drop a lead here</li>}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      <div className="sr-only" role="status" aria-live="polite">{announce}</div>
      {announce && <div className="mt-4"><Alert variant="demo">{announce}</Alert></div>}
    </div>
  );
}
