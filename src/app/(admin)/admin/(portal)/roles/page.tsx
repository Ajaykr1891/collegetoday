import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { RolesMatrix } from "@/components/admin/RolesMatrix";

export const metadata: Metadata = { title: "Roles and Permissions" };

export default function AdminRolesPage() {
  return (
    <>
      <PortalPageHeader title="Roles and Permissions" description="Who can see and do what in this console." />
      <RolesMatrix />
    </>
  );
}
