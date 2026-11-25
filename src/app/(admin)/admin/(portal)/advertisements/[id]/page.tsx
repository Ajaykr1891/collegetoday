import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AdDetail } from "@/components/admin/ads/AdDetail";
import { getAd } from "@/data/demo/ads";

type Props = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Advertisement ${id}` };
}

export default async function AdvertisementDetailsPage({ params }: Props) {
  const { id } = await params;
  const ad = getAd(id);
  if (!ad) notFound();
  return (
    <>
      <div className="mb-4"><Breadcrumbs items={[{ label: "Advertisements", href: "/admin/advertisements/all" }, { label: ad.id }]} /></div>
      <AdDetail ad={ad} nowIso={new Date().toISOString()} />
      <p className="mt-8 text-sm"><Link href="/admin/advertisements/all" className="font-semibold text-navy-900 hover:underline">← All advertisements</Link></p>
    </>
  );
}
