import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { NotificationsList } from "@/components/student/NotificationsList";

export const metadata: Metadata = { title: "Notifications" };

export default function StudentNotificationsPage() {
  return (
    <>
      <PortalPageHeader title="Notifications" description="Updates about your enquiries, applications and counselling." />
      <NotificationsList />
    </>
  );
}
