import { PortalShell, type PortalNavGroup } from "@/components/layout/PortalShell";
import { StudentDemoProvider } from "@/components/student/StudentDemoProvider";
import { UnreadDot } from "@/components/student/UnreadDot";
import { requireUserFor } from "@/server/auth/current-user";

const groups: PortalNavGroup[] = [
  { items: [{ label: "Dashboard", href: "/student", icon: "dashboard" }] },
  {
    heading: "My journey",
    items: [
      { label: "My Profile", href: "/student/profile", icon: "user" },
      { label: "Education Details", href: "/student/education", icon: "graduation" },
      { label: "Course Preferences", href: "/student/preferences", icon: "clipboard" },
    ],
  },
  {
    heading: "Colleges",
    items: [
      { label: "Preferred Colleges", href: "/student/preferred-colleges", icon: "heart" },
      { label: "Saved Colleges", href: "/student/saved", icon: "building" },
    ],
  },
  {
    heading: "Admissions",
    items: [
      { label: "My Enquiries", href: "/student/enquiries", icon: "message" },
      { label: "My Applications", href: "/student/applications", icon: "file" },
      { label: "Counselling Status", href: "/student/counselling", icon: "users" },
      { label: "Documents", href: "/student/documents", icon: "upload" },
    ],
  },
  {
    heading: "Account",
    items: [
      { label: "Notifications", href: "/student/notifications", icon: "bell" },
      { label: "Settings", href: "/student/settings", icon: "settings" },
    ],
  },
];

export default async function StudentPortalLayout({ children }: { children: React.ReactNode }) {
  // With a database this sends signed-out people to the login page. Without one (your own computer) the sample screens stay open.
  const user = await requireUserFor("student");
  return (
    <StudentDemoProvider identity={user ? { name: user.name, email: user.email, phone: user.phone } : undefined}>
      <PortalShell
        title="Student"
        groups={groups}
        user={user ? { name: user.name, role: "Student" } : { name: "Demo Student", role: "Student" }}
        notificationsHref="/student/notifications"
        homeHref="/student"
        loginHref="/student/login"
        bellIndicator={<UnreadDot />}
      >
        {children}
      </PortalShell>
    </StudentDemoProvider>
  );
}
