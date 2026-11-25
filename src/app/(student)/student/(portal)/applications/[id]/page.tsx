import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, CircleDashed } from "lucide-react";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { Card } from "@/components/ui/Card";
import { Stepper } from "@/components/ui/Stepper";
import { Timeline } from "@/components/ui/Timeline";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { applicationSteps, demoApplications } from "@/data/demo/student";
import { formatDate } from "@/lib/format";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => demoApplications.map((a) => ({ id: a.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Application ${id}` };
}

export default async function ApplicationTrackingPage({ params }: Props) {
  const { id } = await params;
  const app = demoApplications.find((a) => a.id === id);
  if (!app) notFound();

  return (
    <>
      <div className="mb-4"><Breadcrumbs items={[{ label: "Applications", href: "/student/applications" }, { label: app.id }]} /></div>
      <PortalPageHeader
        title={app.college}
        description={`${app.course} · ${app.id} · last updated ${formatDate(app.updated)} (demo)`}
        actions={<StatusBadge status={app.status} />}
      />

      <div className="space-y-6">
        <Card>
          <h2 className="font-display text-xl text-navy-900">Progress</h2>
          <div className="mt-6"><Stepper steps={applicationSteps.map((label, i) => ({ label, state: i < app.currentStep ? "done" : i === app.currentStep ? "current" : "upcoming" }))} /></div>
          <Alert variant="info" title="Next step" className="mt-6">{app.nextAction}</Alert>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="font-display text-xl text-navy-900">Documents</h2>
            <ul className="mt-5 space-y-3">
              {app.documents.map((d) => (
                <li key={d.name} className="flex items-center gap-3 text-sm">
                  {d.state === "ready" ? <CheckCircle2 className="h-5 w-5 text-success-600" aria-hidden /> : <CircleDashed className="h-5 w-5 text-saffron-700" aria-hidden />}
                  <span className="text-navy-900">{d.name}</span>
                  <span className="ml-auto text-xs font-bold text-navy-500">{d.state === "ready" ? "Ready" : "Missing"}</span>
                </li>
              ))}
            </ul>
            {app.documents.some((d) => d.state === "missing") && <Button href="/student/documents" variant="secondary" className="mt-6">Go to documents</Button>}
          </Card>
          <Card>
            <h2 className="font-display text-xl text-navy-900">History</h2>
            <div className="mt-6"><Timeline items={app.events} /></div>
          </Card>
        </div>

        <p className="text-sm text-navy-600"><Link href="/student/applications" className="font-semibold text-navy-900 hover:underline">← All applications</Link></p>
      </div>
    </>
  );
}
