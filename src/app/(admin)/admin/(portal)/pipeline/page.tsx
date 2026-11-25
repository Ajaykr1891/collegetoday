import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PipelineBoard } from "@/components/admin/PipelineBoard";

export const metadata: Metadata = { title: "Lead Pipeline" };

export default function AdminPipelinePage() {
  return (
    <>
      <PortalPageHeader title="Lead Pipeline" description="New to Admitted, with Lost and Not interested on the right. Drag cards or use the menu on each card." />
      <PipelineBoard />
    </>
  );
}
