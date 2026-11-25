import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdvertisersAdmin } from "@/components/admin/ads/AdvertisersAdmin";

export const metadata: Metadata = { title: "Advertisers" };
export const dynamic = "force-dynamic";

export default function AdvertisersPage() {
  return (
    <>
      <PortalPageHeader title="Advertisers" description="Colleges and other organisations that buy placements." />
      <AdvertisersAdmin nowIso={new Date().toISOString()} />
    </>
  );
}
