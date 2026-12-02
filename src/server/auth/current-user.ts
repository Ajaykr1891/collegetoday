import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { isDatabaseConfigured } from "@/lib/db";
import { authService, type SessionUser } from "@/server/services/auth.service";
import { decide, homeFor, loginPathFor, PATH_HEADER } from "@/server/auth/access";
import { readSessionToken } from "@/server/auth/session-cookie";

/** The signed-in person for this request, or null. Looked up once per request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  if (!isDatabaseConfigured()) return null;
  return authService.getSessionUser(await readSessionToken());
});

/**
 * Second lock on the staff and student areas (the proxy is the first). Call it in the area's layout.
 * Without a database, local development shows the sample screens with a sample name; the live site never reaches
 * this point without a database because the proxy answers "not found" first.
 */
export async function requireUserFor(area: "admin" | "student"): Promise<SessionUser | null> {
  if (!isDatabaseConfigured()) return null;
  const user = await getCurrentUser();
  if (!user) redirect(loginPathFor(area));
  const pathname = (await headers()).get(PATH_HEADER) ?? `/${area}`;
  const decision = decide(user.role, pathname);
  if (decision === "wrong-area") redirect(homeFor(user.role));
  if (decision === "admins-only") redirect("/admin");
  return user;
}
