import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdAnalytics } from "@/components/admin/ads/AdAnalytics";

export const metadata: Metadata = { title: "Advertisement Analytics" };
export const dynamic = "force-dynamic";

export default function AdvertisementAnalyticsPage() {
  return (
    <>
      <PortalPageHeader title="Advertisement Analytics" description="Impressions, clicks and campaign performance, plus a report for each advertiser." />
      <AdAnalytics nowIso={new Date().toISOString()} />
    </>
  );
}
