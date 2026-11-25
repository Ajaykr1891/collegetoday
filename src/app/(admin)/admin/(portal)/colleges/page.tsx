import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CollegesAdmin } from "@/components/admin/CollegesAdmin";

export const metadata: Metadata = { title: "Colleges" };

export default function AdminCollegesPage() {
  return (
    <>
      <PortalPageHeader title="Colleges" description="Every college listing, its verification and its agreement status." />
      <CollegesAdmin />
    </>
  );
}
