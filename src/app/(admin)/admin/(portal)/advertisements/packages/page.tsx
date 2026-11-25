import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PackagesAdmin } from "@/components/admin/ads/PackagesAdmin";

export const metadata: Metadata = { title: "Pricing Packages" };

export default function AdvertisementPackagesPage() {
  return (
    <>
      <PortalPageHeader title="Pricing Packages" description="Basic, Standard, Premium and Exclusive. Prices are editable placeholders until you decide your own." />
      <PackagesAdmin />
    </>
  );
}
