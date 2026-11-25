import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { NotificationFeed } from "@/components/ui/NotificationFeed";
import { adminNotifications } from "@/data/demo/admin";

export const metadata: Metadata = { title: "Notifications" };

export default function AdminNotificationsPage() {
  return (
    <>
      <PortalPageHeader title="Notifications" description="Things that need your attention." />
      <NotificationFeed initial={adminNotifications} />
    </>
  );
}
