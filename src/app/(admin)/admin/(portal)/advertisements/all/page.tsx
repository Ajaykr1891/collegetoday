import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdsTable } from "@/components/admin/ads/AdsTable";

export const metadata: Metadata = { title: "All Advertisements" };
export const dynamic = "force-dynamic";

export default function AllAdvertisementsPage() {
  return (
    <>
      <PortalPageHeader title="All Advertisements" description="Search, filter and manage every campaign." />
      <AdsTable nowIso={new Date().toISOString()} />
    </>
  );
}
