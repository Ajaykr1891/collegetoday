import type { Metadata } from "next";
import { PortalPageHeader } from "@/components/layout/PortalPageHeader";
import { FollowUpCalendar } from "@/components/admin/FollowUpCalendar";

export const metadata: Metadata = { title: "Follow-up Calendar" };

export default function AdminFollowUpsPage() {
  return (
    <>
      <PortalPageHeader title="Follow-up Calendar" description="Who to contact and when. Chips are coloured by priority and also listed below." />
      <FollowUpCalendar />
    </>
  );
}
