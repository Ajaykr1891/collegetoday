"use client";

import { useState } from "react";
import clsx from "clsx";
import { BellOff } from "lucide-react";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";
import { DemoBadge } from "./Demo";

export interface FeedItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

/** Generic notification list with read/unread, filter and "mark all as read" (local state). */
export function NotificationFeed({ initial }: { initial: FeedItem[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unread = items.filter((n) => !n.read).length;
  const shown = items.filter((n) => filter === "all" || !n.read);
  const setRead = (id: string, read: boolean) => setItems((l) => l.map((n) => (n.id === id ? { ...n, read } : n)));

  const tab = (id: "all" | "unread", label: string) => (
    <button
      type="button"
      aria-pressed={filter === id}
      onClick={() => setFilter(id)}
      className={clsx("rounded-full px-4 py-3 text-sm font-bold transition", filter === id ? "bg-navy-900 text-white" : "bg-white text-navy-800 hover:bg-navy-100")}
    >
      {label}
    </button>
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">{tab("all", "All")}{tab("unread", `Unread (${unread})`)}</div>
        <Button variant="ghost" onClick={() => setItems((l) => l.map((n) => ({ ...n, read: true })))} disabled={unread === 0}>Mark all as read</Button>
      </div>
      {shown.length === 0 ? (
        <EmptyState icon={BellOff} title={filter === "unread" ? "No unread notifications" : "No notifications"} description="New alerts will appear here." />
      ) : (
        <ul className="space-y-3" aria-live="polite">
          {shown.map((n) => (
            <li key={n.id} className={clsx("flex items-start gap-4 rounded-3xl bg-white p-5 shadow-card", !n.read && "ring-2 ring-saffron-300")}>
              <span className={clsx("mt-2 h-2.5 w-2.5 shrink-0 rounded-full", n.read ? "bg-navy-200" : "bg-saffron-500")} aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-navy-900">{n.title}{!n.read && <span className="sr-only"> (unread)</span>}</p>
                <p className="mt-1 text-sm text-navy-700">{n.body}</p>
                <p className="mt-2 flex items-center gap-2 text-xs text-navy-500">{n.time} <DemoBadge /></p>
              </div>
              <button type="button" onClick={() => setRead(n.id, !n.read)} className="shrink-0 px-2 py-3 text-sm font-bold text-navy-900 hover:text-saffron-700">{n.read ? "Mark unread" : "Mark read"}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
