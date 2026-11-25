import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { EnquiriesTable } from "@/components/student/EnquiriesTable";

export const metadata: Metadata = { title: "My Enquiries" };

export default function StudentEnquiriesPage() {
  return (
    <>
      <PortalPageHeader title="My Enquiries" description="Every enquiry you have sent and where it stands." />
      <EnquiriesTable />
    </>
  );
}
