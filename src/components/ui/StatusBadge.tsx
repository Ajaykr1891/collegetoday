import { Badge } from "./Badge";
import { statusMap, type StatusKey } from "@/lib/status";

/**
 * Shows any pipeline/application/commission status in a consistent colour.
 * Pass `demo` on DEMO screens: it appends "(Demo)" so a status such as
 * "Received" can never be mistaken for real money.
 */
export function StatusBadge({ status, demo = false }: { status: StatusKey; demo?: boolean }) {
  const info = statusMap[status];
  return (
    <Badge tone={info.tone}>
      {info.label}
      {demo && <span className="ml-1 font-semibold">(Demo)</span>}
    </Badge>
  );
}
