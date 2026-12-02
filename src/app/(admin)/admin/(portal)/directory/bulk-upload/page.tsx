import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { BulkUpload } from "@/components/admin/directory/BulkUpload";

export const metadata: Metadata = { title: "Bulk Upload" };

export default function AdminBulkUploadPage() {
  return (
    <>
      <PortalPageHeader title="Bulk Upload" description="Download a template, fill it in, and check its columns before a full import." />
      <BulkUpload />
    </>
  );
}
