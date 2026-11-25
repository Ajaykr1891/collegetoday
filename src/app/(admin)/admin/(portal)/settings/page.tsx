import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { SettingsForm } from "@/components/admin/SettingsForm";

export const metadata: Metadata = { title: "General Settings" };

export default function AdminSettingsPage() {
  return (
    <>
      <PortalPageHeader title="General Settings" description="Business details, search defaults and lead rules." />
      <SettingsForm />
    </>
  );
}
