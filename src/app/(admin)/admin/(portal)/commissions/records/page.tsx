import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CommissionRecords } from "@/components/admin/CommissionRecords";

export const metadata: Metadata = { title: "Commission Records" };

export default function AdminCommissionRecordsPage() {
  return (
    <>
      <PortalPageHeader title="Commission Records" description="The ledger of payments actually received, each with a date and reference." />
      <CommissionRecords />
    </>
  );
}
