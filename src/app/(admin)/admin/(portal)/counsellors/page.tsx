import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CounsellorManager } from "@/components/admin/CounsellorManager";

export const metadata: Metadata = { title: "Counsellors" };

export default function AdminCounsellorsPage() {
  return (
    <>
      <PortalPageHeader title="Counsellors" description="Your counselling team and who is available to take new leads." />
      <CounsellorManager />
    </>
  );
}
