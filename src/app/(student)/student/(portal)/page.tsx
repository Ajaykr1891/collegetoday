import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { Dashboard } from "@/components/student/Dashboard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Dashboard" };

export default function StudentDashboardPage() {
  return (
    <>
      <PortalPageHeader
        title="Welcome back, Demo Student"
        description="Here is a snapshot of your admission journey. All figures on this page are DEMO."
        actions={<Button href="/colleges">Explore colleges</Button>}
      />
      <Dashboard />
    </>
  );
}
