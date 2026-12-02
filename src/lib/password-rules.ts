// Password rules that both the sign-up screen (in the browser) and the server use. No secrets or crypto here,
// so it is safe to load in the browser. The server repeats the check because browser checks can be bypassed.

// A short list of passwords that are far too common. Not a full check, just the worst offenders.
const COMMON = new Set([
  "password", "password1", "password123", "12345678", "123456789", "1234567890", "qwertyuiop", "qwerty123", "iloveyou",
  "admin123", "admin@123", "welcome123", "letmein123", "abc12345", "india123", "india@123", "college123", "student123",
]);

/** Returns a plain-words problem with the password, or null when it is acceptable. */
export function passwordProblem(password: string, minLength: number, context: { email?: string; name?: string } = {}): string | null {
  if (password.length < minLength) return `Use at least ${minLength} characters.`;
  if (password.length > 128) return "Use at most 128 characters.";
  const lower = password.toLowerCase();
  if (COMMON.has(lower) || /^(.)\1+$/.test(password)) return "That password is too easy to guess. Choose another.";
  const local = context.email?.split("@")[0]?.toLowerCase();
  if (context.email && lower === context.email.trim().toLowerCase()) return "The password cannot be your email address.";
  if (local && local.length >= 4 && lower === local) return "The password cannot be your email name.";
  if (context.name && context.name.trim().length >= 4 && lower === context.name.trim().toLowerCase()) return "The password cannot be your name.";
  return null;
}
