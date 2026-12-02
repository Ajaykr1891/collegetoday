import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { MissingInfoView } from "@/components/admin/directory/MissingInfoView";

export const metadata: Metadata = { title: "Missing Information" };

export default function AdminMissingInfoPage() {
  return (
    <>
      <PortalPageHeader title="Missing Information" description="Records with gaps, so you know what to chase. Gaps stay empty until a real source fills them." />
      <MissingInfoView />
    </>
  );
}
