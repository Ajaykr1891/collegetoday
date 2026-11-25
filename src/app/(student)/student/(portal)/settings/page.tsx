import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { SettingsTabs } from "@/components/student/SettingsTabs";

export const metadata: Metadata = { title: "Account Settings" };

export default function StudentSettingsPage() {
  return (
    <>
      <PortalPageHeader title="Account Settings" description="Password, how we contact you, and your privacy choices." />
      <SettingsTabs />
    </>
  );
}
