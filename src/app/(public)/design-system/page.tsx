import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Showcase } from "./Showcase";

// Internal reference page for the owner and developers. Not for search engines.
export const metadata: Metadata = {
  title: "Design System",
  description: "Internal reference for College Today UI components.",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return (
    <>
      <PageHeader
        eyebrow="Internal"
        title="Design System"
        description="Every shared building block used across the public site, student portal and admin CRM. All data on this page is DEMO."
      />
      <Showcase />
    </>
  );
}
