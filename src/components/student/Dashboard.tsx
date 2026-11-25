"use client";

import Link from "next/link";
import { ArrowRight, Bell, Building2, CalendarDays, FileText, MessageSquare } from "lucide-react";
import { useStudentDemo } from "./StudentDemoProvider";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { Stepper } from "@/components/ui/Stepper";
import { Timeline } from "@/components/ui/Timeline";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBadge } from "@/components/ui/Demo";
import { applicationSteps, demoActivity, demoApplications, demoCounselling, demoEnquiries } from "@/data/demo/student";
import { formatDate } from "@/lib/format";

export function Dashboard() {
  const { profile, saved, notifications, completeness } = useStudentDemo();
  const unread = notifications.filter((n) => !n.read);
  const lead = demoApplications[0];
  const initials = profile.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
      <div className="space-y-6">
        <section aria-labelledby="stats-title">
          <h2 id="stats-title" className="sr-only">Summary</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Saved colleges" value={saved.length} icon={Building2} demo />
            <StatCard label="Enquiries" value={demoEnquiries.length} icon={MessageSquare} demo />
            <StatCard label="Applications" value={demoApplications.length} icon={FileText} demo />
            <StatCard label="Unread alerts" value={unread.length} icon={Bell} demo />
          </div>
        </section>

        <Card>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-500">Application in progress <DemoBadge /></p>
              <h2 className="font-display mt-1 text-2xl text-navy-900">{lead.college}</h2>
              <p className="text-sm text-navy-600">{lead.course} · {lead.id}</p>
            </div>
            <StatusBadge status={lead.status} />
          </div>
          <div className="mt-6">
            <Stepper steps={applicationSteps.map((label, i) => ({ label, state: i < lead.currentStep ? "done" : i === lead.currentStep ? "current" : "upcoming" }))} />
          </div>
          <p className="mt-6 rounded-2xl bg-navy-50 p-4 text-sm text-navy-800"><strong>Next step:</strong> {lead.nextAction}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={`/student/applications/${lead.id}`} variant="secondary">Track application</Button>
            <Button href="/student/applications" variant="ghost">All applications</Button>
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-2xl text-navy-900">Recent activity <DemoBadge /></h2>
          <div className="mt-6"><Timeline items={demoActivity} /></div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <div className="flex items-center gap-4">
            <span className="font-display flex h-16 w-16 items-center justify-center rounded-full bg-navy-900 text-xl text-white" aria-hidden>{initials}</span>
            <div className="min-w-0">
              <p className="font-display truncate text-xl text-navy-900">{profile.fullName}</p>
              <p className="truncate text-sm text-navy-600">{profile.city}, {profile.state}</p>
            </div>
          </div>
          <div className="mt-6"><ProgressBar value={completeness} label="Profile completeness" /></div>
          <Link href="/student/profile" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-navy-900 hover:text-saffron-700">Review profile <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Card>

        <Card>
          <h2 className="font-display text-xl text-navy-900">Counselling <DemoBadge /></h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-start gap-3"><CalendarDays className="mt-0.5 h-5 w-5 text-saffron-500" aria-hidden />
              <div><dt className="text-xs font-bold uppercase tracking-wider text-navy-500">Next session</dt><dd className="font-semibold text-navy-900">{formatDate(demoCounselling.nextSession.date)}, {demoCounselling.nextSession.time}</dd><dd className="text-navy-600">{demoCounselling.mode} with {demoCounselling.counsellor}</dd></div>
            </div>
          </dl>
          <Link href="/student/counselling" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-navy-900 hover:text-saffron-700">View plan <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Card>

        <Card>
          <h2 className="font-display text-xl text-navy-900">Latest alerts</h2>
          {unread.length ? (
            <ul className="mt-4 space-y-3">
              {unread.slice(0, 3).map((n) => (
                <li key={n.id} className="rounded-2xl bg-navy-50 p-3 text-sm"><p className="font-bold text-navy-900">{n.title}</p><p className="mt-0.5 text-navy-700">{n.body}</p></li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-navy-600">You are all caught up.</p>
          )}
          <Link href="/student/notifications" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-navy-900 hover:text-saffron-700">All notifications <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </Card>
      </div>
    </div>
  );
}
