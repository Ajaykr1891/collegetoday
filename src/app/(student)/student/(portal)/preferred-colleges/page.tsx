import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PreferredColleges } from "@/components/student/PreferredColleges";

export const metadata: Metadata = { title: "Preferred Colleges" };

export default function StudentPreferredCollegesPage() {
  return (
    <>
      <PortalPageHeader title="Preferred Colleges" description="Rank up to five colleges in your order of choice." />
      <PreferredColleges />
    </>
  );
}
