import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CmsManager } from "@/components/admin/CmsManager";

export const metadata: Metadata = { title: "Website CMS" };

export default function AdminCmsPage() {
  return (
    <>
      <PortalPageHeader title="Website CMS" description="Edit page text, FAQs, blog posts and testimonials. Nothing here publishes in the demo." />
      <CmsManager />
    </>
  );
}
