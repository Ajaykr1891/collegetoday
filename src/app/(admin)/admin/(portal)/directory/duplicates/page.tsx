import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DuplicatesView } from "@/components/admin/directory/DuplicatesView";

export const metadata: Metadata = { title: "Duplicate Detection" };

export default function AdminDuplicatesPage() {
  return (
    <>
      <PortalPageHeader title="Duplicate Detection" description="Records that may be the same institution entered twice. A person decides; nothing merges by itself." />
      <DuplicatesView />
    </>
  );
}
