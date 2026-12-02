import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DirectoryAdminTable } from "@/components/admin/directory/DirectoryAdminTable";

export const metadata: Metadata = { title: "Private Colleges (Directory)" };

export default function AdminPrivateCollegesPage() {
  return (
    <>
      <PortalPageHeader title="Private Colleges" description="Private and private deemed institutions. Ownership is recorded on each record, never guessed from the affiliating university." />
      <DirectoryAdminTable scope="private" />
    </>
  );
}
