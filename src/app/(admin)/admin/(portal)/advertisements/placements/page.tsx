import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PlacementsAdmin } from "@/components/admin/ads/PlacementsAdmin";

export const metadata: Metadata = { title: "Advertisement Placements" };
export const dynamic = "force-dynamic";

export default function AdvertisementPlacementsPage() {
  return (
    <>
      <PortalPageHeader title="Placements" description="The four places ads can appear on the public website." />
      <PlacementsAdmin nowIso={new Date().toISOString()} />
    </>
  );
}
