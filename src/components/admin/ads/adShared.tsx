import { StatusBadge } from "@/components/ui/StatusBadge";
import { effectiveStatus, type Ad } from "@/data/demo/ads";

/** Lifecycle shown in admin lists. Expired and Scheduled come from the dates, not from typing. */
export function AdStatus({ ad, now }: { ad: Ad; now: Date }) {
  return <StatusBadge status={effectiveStatus(ad, now)} />;
}

/** Payment shown with "(Demo)" so a confirmed payment can never be mistaken for real money. */
export function PaymentBadge({ ad }: { ad: Ad }) {
  return <StatusBadge status={ad.paymentStatus} demo={ad.paymentStatus === "PAYMENT_CONFIRMED"} />;
}

/** The server passes an ISO timestamp so the browser renders the same instant as the server. */
export const parseNow = (iso: string) => new Date(iso);

/** Words an ad may not use: invented rankings, guarantees and superlatives (business rules 1 and 3). */
export const forbiddenClaim = /\b(guarantee[sd]?|100\s?%|no\.?\s?1|#\s?1|best college|top[- ]ranked|number one|ranked\s#?\d|assured (admission|placement))\b/i;
