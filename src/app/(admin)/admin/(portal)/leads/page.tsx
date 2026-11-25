import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { LeadsManager } from "@/components/admin/LeadsManager";

export const metadata: Metadata = { title: "Leads" };

export default function AdminLeadsPage() {
  return (
    <>
      <PortalPageHeader title="Leads" description="Every student enquiry. Search, filter, assign and open a lead to work on it." />
      <LeadsManager />
    </>
  );
}
