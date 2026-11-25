import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CollegeForm } from "@/components/admin/CollegeForm";

export const metadata: Metadata = { title: "Add College" };

export default function AdminNewCollegePage() {
  return (
    <>
      <PortalPageHeader title="Add College" description="Add a college only with a source. Verification and agreements need evidence." />
      <CollegeForm />
    </>
  );
}
