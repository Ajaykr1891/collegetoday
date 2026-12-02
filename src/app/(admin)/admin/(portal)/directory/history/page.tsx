import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ImportHistoryView } from "@/components/admin/directory/ImportHistoryView";

export const metadata: Metadata = { title: "Import History" };

export default function AdminImportHistoryPage() {
  return (
    <>
      <PortalPageHeader title="Import History" description="Every real import, with its source, date and number of records." />
      <ImportHistoryView />
    </>
  );
}
