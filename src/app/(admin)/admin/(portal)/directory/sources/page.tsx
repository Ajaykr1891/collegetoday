import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DataSourcesView } from "@/components/admin/directory/DataSourcesView";

export const metadata: Metadata = { title: "Data Source Management" };

export default function AdminDataSourcesPage() {
  return (
    <>
      <PortalPageHeader title="Data Source Management" description="Where directory data may come from, how it may be obtained, and under which terms." />
      <DataSourcesView />
    </>
  );
}
