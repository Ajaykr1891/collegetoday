import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { DirectoryForm } from "@/components/admin/directory/DirectoryForm";

export const metadata: Metadata = { title: "Add College (Directory)" };

export default function AdminAddDirectoryCollegePage() {
  return (
    <>
      <PortalPageHeader title="Add College" description="Add an institution by hand. Anything you do not know can stay empty; nothing is guessed." />
      <DirectoryForm />
    </>
  );
}
