import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdForm } from "@/components/admin/ads/AdForm";

export const metadata: Metadata = { title: "Create Advertisement" };

export default function CreateAdvertisementPage() {
  return (
    <>
      <PortalPageHeader title="Create Advertisement" description="Every paid placement is labelled Sponsored and needs admin approval before it can go live." />
      <AdForm />
    </>
  );
}
