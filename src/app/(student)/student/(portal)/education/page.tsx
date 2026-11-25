import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { EducationManager } from "@/components/student/EducationManager";

export const metadata: Metadata = { title: "Education Details" };

export default function StudentEducationPage() {
  return (
    <>
      <PortalPageHeader title="Education Details" description="Add your school and college marks. Use the numbers on your mark sheets." />
      <EducationManager />
    </>
  );
}
