import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function AdminDashboardPage() {
  return (
    <>
      <PortalPageHeader title="Dashboard" description="A snapshot of leads, admissions and commission. Every figure on this page is DEMO." />
      <AdminDashboard />
    </>
  );
}
