import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DocumentsManager } from "@/components/student/DocumentsManager";

export const metadata: Metadata = { title: "Documents" };

export default function StudentDocumentsPage() {
  return (
    <>
      <PortalPageHeader title="Documents" description="The papers most applications ask for. Real uploads will be private and checked for safety." />
      <DocumentsManager />
    </>
  );
}
