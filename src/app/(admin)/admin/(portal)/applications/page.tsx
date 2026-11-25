import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ApplicationsAdmin } from "@/components/admin/ApplicationsAdmin";

export const metadata: Metadata = { title: "Applications" };

export default function AdminApplicationsPage() {
  return (
    <>
      <PortalPageHeader title="Applications" description="Every student application and where it stands." />
      <ApplicationsAdmin />
    </>
  );
}
