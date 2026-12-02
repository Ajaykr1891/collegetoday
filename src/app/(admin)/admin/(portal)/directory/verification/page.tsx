import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { VerificationQueue } from "@/components/admin/directory/VerificationQueue";
import { DemoNotice } from "@/components/ui/Demo";

export const metadata: Metadata = { title: "College Verification" };

export default function AdminVerificationPage() {
  return (
    <>
      <PortalPageHeader title="College Verification" description="Check records against an official source before they are shown as Verified." />
      <div className="mb-6"><DemoNotice>Decisions on this page are not saved. A “Verified” status needs the source, its page address and date, who checked it, and a source under 12 months old.</DemoNotice></div>
      <VerificationQueue />
    </>
  );
}
