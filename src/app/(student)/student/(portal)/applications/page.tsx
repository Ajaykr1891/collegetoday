import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ApplicationsTable } from "@/components/student/ApplicationsTable";

export const metadata: Metadata = { title: "My Applications" };

export default function StudentApplicationsPage() {
  return (
    <>
      <PortalPageHeader title="My Applications" description="Track each application from draft to decision." />
      <ApplicationsTable />
    </>
  );
}
