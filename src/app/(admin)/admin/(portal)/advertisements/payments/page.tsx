import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdPayments } from "@/components/admin/ads/AdPayments";

export const metadata: Metadata = { title: "Advertisement Payments" };

export default function AdvertisementPaymentsPage() {
  return (
    <>
      <PortalPageHeader title="Payment Tracking" description="What has been invoiced and what has actually been received." />
      <AdPayments />
    </>
  );
}
