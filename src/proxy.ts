import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { areaOf, decide, homeFor, isOpenPage, loginPathFor, PATH_HEADER } from "@/server/auth/access";
import { SESSION_COOKIE } from "@/server/auth/session-cookie";
import { authService } from "@/server/services/auth.service";

// The first lock on the staff (/admin) and student (/student) areas. It runs before any of their pages is shown,
// including the background requests the browser makes while moving between pages.
//
//   * No database connected, on the live site: both areas answer "not found" (they do not exist yet).
//   * No database connected, on your own computer: the sample screens stay open so you can work on them.
//   * Database connected: a valid sign-in is required, and the person's role decides what they may open.
//
// Each area's layout checks again (src/server/auth/current-user.ts), so one lock failing does not open the door.

function closed(request: NextRequest) {
  const response = NextResponse.rewrite(new URL("/closed-area", request.url));
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

function redirectTo(request: NextRequest, pathname: string, next?: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = next ? `?next=${encodeURIComponent(next)}` : "";
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const area = areaOf(pathname);
  if (!area) return NextResponse.next();

  if (!process.env.DATABASE_URL) {
    return process.env.NODE_ENV === "production" ? closed(request) : NextResponse.next();
  }

  const headers = new Headers(request.headers);
  headers.set(PATH_HEADER, pathname);
  const pass = () => {
    const response = NextResponse.next({ request: { headers } });
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  };

  if (isOpenPage(pathname)) return pass();

  let user = null;
  try {
    user = await authService.getSessionUser(request.cookies.get(SESSION_COOKIE)?.value);
  } catch {
    // The database did not answer. Stay locked rather than open.
    return new NextResponse("Service temporarily unavailable.", { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  if (!user) return redirectTo(request, loginPathFor(area), request.method === "GET" ? `${pathname}${search}` : undefined);

  const decision = decide(user.role, pathname);
  if (decision === "wrong-area") return redirectTo(request, homeFor(user.role));
  if (decision === "admins-only") return redirectTo(request, "/admin");
  return pass();
}

export const config = {
  matcher: ["/admin/:path*", "/student/:path*"],
};
