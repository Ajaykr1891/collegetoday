import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { ProfileForm } from "@/components/student/ProfileForm";

export const metadata: Metadata = { title: "My Profile" };

export default function StudentProfilePage() {
  return (
    <>
      <PortalPageHeader title="My Profile" description="Your personal details. Counsellors use these to contact and guide you." />
      <ProfileForm />
    </>
  );
}
