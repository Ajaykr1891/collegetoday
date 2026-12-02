import type { Role } from "@prisma/client";

// Who may open which pages. Plain rules, no database: the proxy and the page layouts both use them.

/** Parts of the staff area that only an administrator may open. Counsellors get leads, pipeline, colleges and admissions. */
export const ADMIN_ONLY_PREFIXES = [
  "/admin/roles",
  "/admin/settings",
  "/admin/cms",
  "/admin/reports",
  "/admin/commissions",
  "/admin/advertisements",
  "/admin/directory",
] as const;

/** The proxy copies the page address into this request header so page layouts can see it. */
export const PATH_HEADER = "x-ct-path";

/** Pages anyone may open without signing in. */
const OPEN_PAGES = ["/admin/login", "/student/login", "/student/register", "/student/forgot-password"];

export const isOpenPage = (pathname: string) => OPEN_PAGES.includes(pathname);

export const areaOf = (pathname: string): "admin" | "student" | null =>
  pathname === "/admin" || pathname.startsWith("/admin/") ? "admin" : pathname === "/student" || pathname.startsWith("/student/") ? "student" : null;

export const loginPathFor = (area: "admin" | "student") => (area === "admin" ? "/admin/login" : "/student/login");
export const roleLabel = (role: Role) => (role === "ADMIN" ? "Administrator" : role === "COUNSELLOR" ? "Counsellor" : "Student");
export const homeFor = (role: Role) => (role === "STUDENT" ? "/student" : "/admin");

const matches = (pathname: string, prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

export type Decision = "allow" | "wrong-area" | "admins-only";

export function decide(role: Role, pathname: string): Decision {
  const area = areaOf(pathname);
  if (area === "student") return role === "STUDENT" ? "allow" : "wrong-area";
  if (area === "admin") {
    if (role === "STUDENT") return "wrong-area";
    if (role !== "ADMIN" && ADMIN_ONLY_PREFIXES.some((p) => matches(pathname, p))) return "admins-only";
    return "allow";
  }
  return "allow";
}
