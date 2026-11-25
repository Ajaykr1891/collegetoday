import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ProfileSettings } from "@/components/admin/ProfileSettings";

export const metadata: Metadata = { title: "My Profile" };

export default function AdminProfilePage() {
  return (
    <>
      <PortalPageHeader title="Profile and Account" description="Your details and sign-in protection." />
      <ProfileSettings />
    </>
  );
}
