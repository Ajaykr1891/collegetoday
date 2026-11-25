import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { SavedColleges } from "@/components/student/SavedColleges";

export const metadata: Metadata = { title: "Saved Colleges" };

export default function StudentSavedPage() {
  return (
    <>
      <PortalPageHeader title="Saved Colleges" description="Colleges you bookmarked to look at again." />
      <SavedColleges />
    </>
  );
}
