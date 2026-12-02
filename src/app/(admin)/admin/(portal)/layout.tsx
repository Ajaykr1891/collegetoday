import type { Role } from "@prisma/client";
import { PortalShell, type PortalNavGroup } from "@/components/layout/PortalShell";
import { ADMIN_ONLY_PREFIXES, roleLabel } from "@/server/auth/access";
import { requireUserFor } from "@/server/auth/current-user";

const groups: PortalNavGroup[] = [
  { items: [{ label: "Dashboard", href: "/admin", icon: "dashboard" }] },
  {
    heading: "Leads",
    items: [
      { label: "Leads", href: "/admin/leads", icon: "users" },
      { label: "Pipeline", href: "/admin/pipeline", icon: "kanban" },
      { label: "Follow-ups", href: "/admin/follow-ups", icon: "calendar" },
      { label: "Counsellors", href: "/admin/counsellors", icon: "user" },
    ],
  },
  {
    heading: "Admissions",
    items: [
      { label: "Applications", href: "/admin/applications", icon: "file" },
      { label: "Colleges", href: "/admin/colleges", icon: "building" },
      { label: "Courses", href: "/admin/courses", icon: "book" },
      { label: "Partnerships", href: "/admin/partnerships", icon: "handshake" },
    ],
  },
  {
    heading: "College Directory",
    items: [
      { label: "All colleges", href: "/admin/directory", icon: "building" },
      { label: "Private colleges", href: "/admin/directory/private", icon: "building" },
      { label: "Private universities", href: "/admin/directory/universities", icon: "graduation" },
      { label: "Add college", href: "/admin/directory/new", icon: "tag" },
      { label: "Verification", href: "/admin/directory/verification", icon: "shield" },
      { label: "Data import", href: "/admin/directory/import", icon: "upload" },
      { label: "Bulk upload", href: "/admin/directory/bulk-upload", icon: "upload" },
      { label: "Duplicates", href: "/admin/directory/duplicates", icon: "clipboard" },
      { label: "Missing information", href: "/admin/directory/missing", icon: "file" },
      { label: "Update requests", href: "/admin/directory/requests", icon: "message" },
      { label: "Import history", href: "/admin/directory/history", icon: "calendar" },
      { label: "Data sources", href: "/admin/directory/sources", icon: "globe" },
    ],
  },
  {
    heading: "Money",
    items: [
      { label: "Commissions", href: "/admin/commissions", icon: "wallet" },
      { label: "Commission records", href: "/admin/commissions/records", icon: "clipboard" },
    ],
  },
  {
    heading: "Advertisements",
    items: [
      { label: "Ad dashboard", href: "/admin/advertisements", icon: "megaphone" },
      { label: "All ads", href: "/admin/advertisements/all", icon: "file" },
      { label: "Create ad", href: "/admin/advertisements/new", icon: "tag" },
      { label: "Placements", href: "/admin/advertisements/placements", icon: "kanban" },
      { label: "Pricing packages", href: "/admin/advertisements/packages", icon: "tag" },
      { label: "Advertisers", href: "/admin/advertisements/advertisers", icon: "handshake" },
      { label: "Ad payments", href: "/admin/advertisements/payments", icon: "wallet" },
      { label: "Ad analytics", href: "/admin/advertisements/analytics", icon: "chart" },
    ],
  },
  {
    heading: "Website",
    items: [
      { label: "Website CMS", href: "/admin/cms", icon: "globe" },
      { label: "Reports", href: "/admin/reports", icon: "chart" },
    ],
  },
  {
    heading: "Admin",
    items: [
      { label: "Notifications", href: "/admin/notifications", icon: "bell" },
      { label: "Roles and permissions", href: "/admin/roles", icon: "shield" },
      { label: "Settings", href: "/admin/settings", icon: "settings" },
      { label: "My profile", href: "/admin/profile", icon: "user" },
    ],
  },
];

/** A counsellor does not see the parts of the menu that only an administrator may open. */
const visibleGroups = (role: Role | undefined): PortalNavGroup[] =>
  role === "ADMIN" || role === undefined
    ? groups
    : groups
        .map((g) => ({ ...g, items: g.items.filter((i) => !ADMIN_ONLY_PREFIXES.some((p) => i.href === p || i.href.startsWith(`${p}/`))) }))
        .filter((g) => g.items.length > 0);

export default async function AdminPortalLayout({ children }: { children: React.ReactNode }) {
  // With a database this sends signed-out people to the login page. Without one (your own computer) the sample screens stay open.
  const user = await requireUserFor("admin");
  return (
    <PortalShell
      title="Admin"
      groups={visibleGroups(user?.role)}
      user={user ? { name: user.name, role: roleLabel(user.role) } : { name: "Demo Admin", role: "Administrator" }}
      notificationsHref="/admin/notifications"
      homeHref="/admin"
      loginHref="/admin/login"
    >
      {children}
    </PortalShell>
  );
}
