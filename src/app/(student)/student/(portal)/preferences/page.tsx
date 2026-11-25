import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { PreferencesForm } from "@/components/student/PreferencesForm";

export const metadata: Metadata = { title: "Course Preferences" };

export default function StudentPreferencesPage() {
  return (
    <>
      <PortalPageHeader title="Course Preferences" description="Tell us what you are looking for so shortlists fit you." />
      <PreferencesForm />
    </>
  );
}
