import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { UpdateRequestsView } from "@/components/admin/directory/UpdateRequestsView";
import { DemoNotice } from "@/components/ui/Demo";

export const metadata: Metadata = { title: "College Update Requests" };

export default function AdminUpdateRequestsPage() {
  return (
    <>
      <PortalPageHeader title="College Update Requests" description="Changes suggested by colleges or students. Approve only what you can check." />
      <div className="mb-6"><DemoNotice>These requests are samples. Approving one here does not change any record.</DemoNotice></div>
      <UpdateRequestsView />
    </>
  );
}
