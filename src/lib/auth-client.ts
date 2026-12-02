import { safeNext } from "@/lib/csrf";

// Small helpers for the sign-in screens (browser side). They talk to /api/auth/* and return plain results.

export type PostResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string; fields: Record<string, string> };

export async function postJson<T>(url: string, body?: unknown): Promise<PostResult<T>> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const json = (await res.json().catch(() => null)) as
      | { ok: true; data: T }
      | { ok: false; error?: { message?: string; fields?: Record<string, string> } }
      | null;
    if (res.ok && json?.ok) return { ok: true, data: json.data };
    const error = json && !json.ok ? json.error : undefined;
    return { ok: false, status: res.status, message: error?.message ?? "Something went wrong. Please try again.", fields: error?.fields ?? {} };
  } catch {
    return { ok: false, status: 0, message: "We could not reach the server. Check your internet and try again.", fields: {} };
  }
}

/** Where to go after signing in: the page the person first asked for (if it is inside the right area), else their home. */
export function destinationAfterSignIn(home: string, area: "admin" | "student"): string {
  const wanted = new URLSearchParams(window.location.search).get("next");
  return safeNext(wanted, area) ?? home;
}
