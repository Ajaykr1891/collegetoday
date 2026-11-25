"use client";

import { useState } from "react";
import clsx from "clsx";
import { BellOff } from "lucide-react";
import { useStudentDemo } from "./StudentDemoProvider";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { DemoBadge } from "@/components/ui/Demo";

export function NotificationsList() {
  const { notifications, setRead, markAllRead } = useStudentDemo();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const unread = notifications.filter((n) => !n.read).length;
  const shown = notifications.filter((n) => filter === "all" || !n.read);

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
        <Button variant="ghost" onClick={markAllRead} disabled={unread === 0}>Mark all as read</Button>
      </div>
      {shown.length === 0 ? (
        <EmptyState icon={BellOff} title={filter === "unread" ? "No unread notifications" : "No notifications"} description="New updates about your enquiries and applications will appear here." />
      ) : (
        <ul className="space-y-3" aria-live="polite">
          {shown.map((n) => (
            <li key={n.id} className={clsx("flex items-start gap-4 rounded-3xl p-5 shadow-card", n.read ? "bg-white" : "bg-white ring-2 ring-saffron-300")}>
              <span className={clsx("mt-2 h-2.5 w-2.5 shrink-0 rounded-full", n.read ? "bg-navy-200" : "bg-saffron-500")} aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="font-bold text-navy-900">{n.title} {!n.read && <span className="sr-only">(unread)</span>}</p>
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
