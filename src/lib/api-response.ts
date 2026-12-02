import { NextResponse } from "next/server";

// Every API route answers in the same JSON shape, so the website and the
// future mobile app can handle responses the same way.
//
//   success: { ok: true,  data: ... }
//   failure: { ok: false, error: { code, message, fields? } }

export interface ApiErrorBody {
  code: string;
  message: string;
  fields?: Record<string, string>;
}

export const ok = <T>(data: T, status = 200) => NextResponse.json({ ok: true, data }, { status });

export const fail = (status: number, code: string, message: string, fields?: Record<string, string>) =>
  NextResponse.json({ ok: false, error: { code, message, fields } satisfies ApiErrorBody }, { status });

export const badRequest = (message: string, fields?: Record<string, string>) =>
  fail(400, "BAD_REQUEST", message, fields);

export const tooManyRequests = (retryAfterSeconds: number) => {
  const res = fail(429, "TOO_MANY_REQUESTS", "Too many requests. Please wait a little and try again.");
  res.headers.set("Retry-After", String(retryAfterSeconds));
  return res;
};

export const payloadTooLarge = () => fail(413, "PAYLOAD_TOO_LARGE", "That request is too large.");

export const notConfigured = (what: string) =>
  fail(503, "NOT_CONFIGURED", `${what} is not set up yet.`);

export const serverError = () => fail(500, "SERVER_ERROR", "Something went wrong. Please try again.");
