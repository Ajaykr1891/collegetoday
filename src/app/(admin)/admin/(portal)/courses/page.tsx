import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { CoursesAdmin } from "@/components/admin/CoursesAdmin";

export const metadata: Metadata = { title: "Courses" };

export default function AdminCoursesPage() {
  return (
    <>
      <PortalPageHeader title="Courses" description="The course information shown on the public website." />
      <CoursesAdmin />
    </>
  );
}
