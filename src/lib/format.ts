// Formatting helpers with a fixed locale and time zone so server and browser
// always produce identical text (avoids hydration mismatches).

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const date = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
const dateTime = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata",
});

/** 1250000 -> "₹12,50,000" */
export const formatInr = (amount: number) => inr.format(amount);
/** ISO date string -> "05 Mar 2026" (India time) */
export const formatDate = (iso: string) => date.format(new Date(iso));
/** ISO date string -> "05 Mar, 03:30 pm" (India time) */
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));
