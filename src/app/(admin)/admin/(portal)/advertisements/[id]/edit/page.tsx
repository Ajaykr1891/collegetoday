import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdForm } from "@/components/admin/ads/AdForm";
import { getAd } from "@/data/demo/ads";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Edit ${id}` };
}

export default async function EditAdvertisementPage({ params }: Props) {
  const { id } = await params;
  const ad = getAd(id);
  if (!ad) notFound();
  return (
    <>
      <PortalPageHeader title={`Edit ${ad.id}`} description={ad.name} />
      <AdForm ad={ad} />
    </>
  );
}
