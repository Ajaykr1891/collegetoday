import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CounsellingStatus } from "@/components/student/CounsellingStatus";

export const metadata: Metadata = { title: "Counselling Status" };

export default function StudentCounsellingPage() {
  return (
    <>
      <PortalPageHeader title="Counselling Status" description="Where you are in your counselling plan and what comes next." />
      <CounsellingStatus />
    </>
  );
}
