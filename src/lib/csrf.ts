// Stops other websites from making a signed-in visitor's browser send a request to us (cross-site request forgery).
// Browsers always tell us where a request came from. A request that comes from another website is refused.
// The session cookie is also SameSite=Lax, which is a second layer of the same protection.

export function isSameOrigin(request: Request): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") return false;

  const origin = request.headers.get("origin");
  if (!origin) return fetchSite === "same-origin" || fetchSite === "none"; // old browsers send Origin on every POST
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Only allow sending a visitor back to a page inside our own admin or student area. */
export function safeNext(value: string | null | undefined, area: "admin" | "student"): string | null {
  if (!value || !value.startsWith(`/${area}`) || value.startsWith("//") || value.includes("\\")) return null;
  return value;
}
