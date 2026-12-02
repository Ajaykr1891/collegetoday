import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DirectoryForm } from "@/components/admin/directory/DirectoryForm";
import { getDirectoryCollegeById } from "@/data/directory/queries";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const college = getDirectoryCollegeById((await params).id);
  return { title: college ? `Edit ${college.name}` : "Edit College (Directory)" };
}

export default async function AdminEditDirectoryCollegePage({ params }: Props) {
  const college = getDirectoryCollegeById((await params).id);
  if (!college) notFound();
  return (
    <>
      <PortalPageHeader title={college.name} description={`${college.id} · ${college.city}, ${college.state}`} />
      <DirectoryForm college={college} />
    </>
  );
}
