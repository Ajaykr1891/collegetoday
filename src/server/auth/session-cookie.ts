import { cookies } from "next/headers";

// The browser holds one cookie with a random token. It cannot be read by page scripts (HttpOnly), is not sent
// from other websites on form posts (SameSite=Lax), and is sent only over HTTPS on the live site (Secure).

export const SESSION_COOKIE = "ct_session";

/** Plain http://localhost cannot carry a Secure cookie in every tool, so Secure is relaxed only there. */
const isLocalHost = (host: string | null) => !host || /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);

export async function setSessionCookie(token: string, maxAgeSeconds: number, host: string | null) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !isLocalHost(host),
    path: "/",
    maxAge: maxAgeSeconds,
  });
}

export async function clearSessionCookie() {
  (await cookies()).set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

export async function readSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}
