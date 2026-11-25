import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PartnershipsAdmin } from "@/components/admin/PartnershipsAdmin";

export const metadata: Metadata = { title: "Partnerships" };

export default function AdminPartnershipsPage() {
  return (
    <>
      <PortalPageHeader title="Partnerships" description="Written agreements with colleges. Commission is always tracked against these." />
      <PartnershipsAdmin />
    </>
  );
}
