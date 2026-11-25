import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ReportsView } from "@/components/admin/ReportsView";

export const metadata: Metadata = { title: "Reports and Analytics" };

export default function AdminReportsPage() {
  return (
    <>
      <PortalPageHeader title="Reports and Analytics" description="Leads, admissions and commission over time. Demo numbers only." />
      <ReportsView />
    </>
  );
}
