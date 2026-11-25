import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CommissionsAdmin } from "@/components/admin/CommissionsAdmin";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Commissions" };

export default function AdminCommissionsPage() {
  return (
    <>
      <PortalPageHeader
        title="Commissions"
        description="What colleges owe under their agreements, and what has actually been received."
        actions={<Button href="/admin/commissions/records" variant="ghost">Payment records</Button>}
      />
      <CommissionsAdmin />
    </>
  );
}
