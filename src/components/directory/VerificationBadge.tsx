import { BadgeCheck, CircleHelp, Clock, TriangleAlert } from "lucide-react";
import clsx from "clsx";
import type { DirectoryCollege, VerificationStatus } from "@/types/directory";

const styles: Record<VerificationStatus, { label: string; box: string; icon: React.ComponentType<{ className?: string }> }> = {
  VERIFIED: { label: "Verified", box: "bg-success-50 text-success-700", icon: BadgeCheck },
  UNVERIFIED: { label: "Unverified", box: "bg-navy-50 text-navy-700", icon: CircleHelp },
  NEEDS_REVIEW: { label: "Needs review", box: "bg-warning-50 text-warning-600", icon: TriangleAlert },
  OUTDATED: { label: "Outdated", box: "bg-danger-50 text-danger-700", icon: Clock },
};

export const verificationLabel = (s: VerificationStatus) => styles[s].label;

/** Clear Verified / Unverified pill. Demo records add "(Demo)" so a sample can never look like a real check. */
export function VerificationBadge({ status, demo = false, className }: { status: VerificationStatus; demo?: boolean; className?: string }) {
  const { label, box, icon: Icon } = styles[status];
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold", box, className)}>
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {label}{demo ? " (Demo)" : ""}
    </span>
  );
}

export const verificationStatuses = Object.keys(styles) as VerificationStatus[];

/** One-line explanation that sits next to the badge on a profile. */
export const verificationExplanation = (c: DirectoryCollege) => {
  switch (c.verification.status) {
    case "VERIFIED":
      return "A person checked these details against the recorded source.";
    case "NEEDS_REVIEW":
      return "Some details are flagged for a re-check. Treat them as unconfirmed.";
    case "OUTDATED":
      return "The source for this record is old. Confirm every detail with the college.";
    default:
      return "These details come from a list or entry that has not been checked by College Today.";
  }
};
