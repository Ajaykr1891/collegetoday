import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ImportWizard } from "@/components/admin/directory/ImportWizard";

export const metadata: Metadata = { title: "College Data Import" };

export default function AdminImportPage() {
  return (
    <>
      <PortalPageHeader title="College Data Import" description="Import colleges from a CSV file: choose the source, match columns, check every row, then confirm." />
      <ImportWizard />
    </>
  );
}
