import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { Dashboard } from "@/components/student/Dashboard";
import { Button } from "@/components/ui/Button";
import { getCurrentUser } from "@/server/auth/current-user";

export const metadata: Metadata = { title: "Dashboard" };

export default async function StudentDashboardPage() {
  const user = await getCurrentUser();
  const firstName = user?.name.split(" ")[0] ?? "Demo Student";
  return (
    <>
      <PortalPageHeader
        title={`Welcome back, ${firstName}`}
        description="Here is a snapshot of your admission journey. The figures and lists on this page are sample data (DEMO) until your own records are connected."
        actions={<Button href="/colleges">Explore colleges</Button>}
      />
      <Dashboard />
    </>
  );
}
