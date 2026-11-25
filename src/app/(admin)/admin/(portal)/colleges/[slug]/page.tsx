import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CollegeForm } from "@/components/admin/CollegeForm";
import { getCollegeBySlug } from "@/data/college-queries";

type Props = { params: Promise<{ slug: string }> };

// Rendered on demand: there are hundreds of colleges and no need to prebuild admin pages.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  return { title: college ? `Edit ${college.name}` : "College" };
}

export default async function AdminEditCollegePage({ params }: Props) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) notFound();
  return (
    <>
      <PortalPageHeader title={college.name} description={`${college.city}, ${college.state}`} />
      <CollegeForm college={college} />
    </>
  );
}
