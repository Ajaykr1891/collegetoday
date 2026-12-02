import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DirectoryAdminTable } from "@/components/admin/directory/DirectoryAdminTable";

export const metadata: Metadata = { title: "Private Universities (Directory)" };

export default function AdminPrivateUniversitiesPage() {
  return (
    <>
      <PortalPageHeader title="Private Universities" description="Private universities and private deemed-to-be universities." />
      <DirectoryAdminTable scope="universities" />
    </>
  );
}
