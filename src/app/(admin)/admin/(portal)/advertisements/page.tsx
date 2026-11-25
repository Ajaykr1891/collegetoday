import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdsDashboard } from "@/components/admin/ads/AdsDashboard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Advertisements" };
// Dates decide what is live, so this page is rendered fresh on every visit.
export const dynamic = "force-dynamic";

export default function AdvertisementsDashboardPage() {
  return (
    <>
      <PortalPageHeader
        title="Advertisements"
        description="Sponsored placements across the website: what is live, what needs approval, and how it performs."
        actions={<Button href="/admin/advertisements/new">Create advertisement</Button>}
      />
      <AdsDashboard nowIso={new Date().toISOString()} />
    </>
  );
}
