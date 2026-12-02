import { isValidEmail, isValidPhone } from "@/lib/validation";
import { passwordProblem } from "@/lib/password-rules";
import type { Area } from "@/server/services/auth.service";

// Checks untrusted JSON from the browser. Same rules as the forms, repeated on the server because browser checks can be bypassed.

type Fields = Record<string, string>;
type Parsed<T> = { ok: true; value: T } | { ok: false; fields: Fields };

const asObject = (body: unknown): Record<string, unknown> | null =>
  typeof body === "object" && body !== null && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
const text = (o: Record<string, unknown>, key: string) => (typeof o[key] === "string" ? (o[key] as string) : "");

export function parseLogin(body: unknown): Parsed<{ email: string; password: string; area: Area }> {
  const o = asObject(body);
  if (!o) return { ok: false, fields: { _: "Request body must be a JSON object." } };
  const email = text(o, "email").trim().toLowerCase();
  const password = text(o, "password");
  const area: Area | null = o.area === "staff" || o.area === "student" ? o.area : null;

  const fields: Fields = {};
  if (!isValidEmail(email) || email.length > 190) fields.email = "Enter a valid email address.";
  if (!password || password.length > 128) fields.password = "Enter your password.";
  if (!area) fields._ = "Unknown sign-in area.";
  return Object.keys(fields).length || !area ? { ok: false, fields } : { ok: true, value: { email, password, area } };
}

export function parseStudentRegistration(body: unknown): Parsed<{ name: string; email: string; phone: string; password: string }> {
  const o = asObject(body);
  if (!o) return { ok: false, fields: { _: "Request body must be a JSON object." } };
  const name = text(o, "name").trim();
  const email = text(o, "email").trim().toLowerCase();
  const phoneRaw = text(o, "phone").trim();
  const password = text(o, "password");

  const fields: Fields = {};
  if (name.length < 3) fields.name = "Enter your full name (at least 3 characters).";
  else if (name.length > 100) fields.name = "Name must be under 100 characters.";
  if (!isValidEmail(email) || email.length > 190) fields.email = "Enter a valid email address.";
  if (!isValidPhone(phoneRaw)) fields.phone = "Enter a valid 10-digit Indian mobile number.";
  const problem = passwordProblem(password, 8, { email, name });
  if (problem) fields.password = problem;
  if (o.agree !== true) fields.agree = "Please tick the box to continue.";
  if (Object.keys(fields).length) return { ok: false, fields };

  return { ok: true, value: { name, email, phone: `+91${phoneRaw.replace(/[\s-]/g, "").slice(-10)}`, password } };
}
