import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The admin and student screens are DEMO screens: there is no real login yet. On the live site they must not be
// open to everyone, so this guard runs before any of them is shown.
//
//   * Default (no settings): both areas answer "not found", as if they did not exist.
//   * If PREVIEW_ACCESS_USER and PREVIEW_ACCESS_PASSWORD are set in the hosting settings, the browser asks for
//     that username and password first (HTTP Basic). Use this only to look at the demo screens yourself.
//
// This is a stop-gap, NOT the real login. Real sign-in with roles comes with the backend phase.
// While developing on your own computer (`npm run dev`) the guard is off. Set PREVIEW_GUARD=on to test it.

const REALM = 'Basic realm="College Today preview", charset="UTF-8"';

/** Compare two strings in the same time whatever the content, so the password cannot be guessed by timing. */
function same(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

function allowed(request: NextRequest, user: string, password: string): boolean {
  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return false;
  try {
    const decoded = atob(header.slice(6));
    const split = decoded.indexOf(":");
    if (split < 0) return false;
    return same(decoded.slice(0, split), user) && same(decoded.slice(split + 1), password);
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  const guardOn = process.env.NODE_ENV === "production" || process.env.PREVIEW_GUARD === "on";
  if (!guardOn) return NextResponse.next();

  const user = process.env.PREVIEW_ACCESS_USER ?? "";
  const password = process.env.PREVIEW_ACCESS_PASSWORD ?? "";

  // No password configured: stay closed.
  if (!user || !password) {
    const closed = NextResponse.rewrite(new URL("/closed-area", request.url), { status: 404 });
    closed.headers.set("Cache-Control", "no-store");
    closed.headers.set("X-Robots-Tag", "noindex, nofollow");
    return closed;
  }

  if (!allowed(request, user, password)) {
    return new NextResponse("Sign in to see the College Today demo screens.", {
      status: 401,
      headers: { "WWW-Authenticate": REALM, "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
    });
  }

  const res = NextResponse.next();
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/student/:path*"],
};
