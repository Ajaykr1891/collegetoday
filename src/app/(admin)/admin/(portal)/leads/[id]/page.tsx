import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadDetail } from "@/components/admin/LeadDetail";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getLead } from "@/data/demo/admin";
import { demoLeads } from "@/data/demo/leads";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => demoLeads.map((l) => ({ id: l.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: `Lead ${id}` };
}

export default async function AdminLeadDetailPage({ params }: Props) {
  const { id } = await params;
  const lead = getLead(id);
  if (!lead) notFound();
  return (
    <>
      <div className="mb-4"><Breadcrumbs items={[{ label: "Leads", href: "/admin/leads" }, { label: lead.id }]} /></div>
      <LeadDetail lead={lead} />
      <p className="mt-8 text-sm"><Link href="/admin/leads" className="font-semibold text-navy-900 hover:underline">← All leads</Link></p>
    </>
  );
}
