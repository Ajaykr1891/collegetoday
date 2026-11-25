export type Tone = "navy" | "blue" | "orange" | "green" | "red" | "gray";

export interface StatusInfo {
  label: string;
  tone: Tone;
}

// One place that decides how every status looks, so the admin CRM, the student
// portal and the public site stay consistent.
export const statusMap = {
  // Lead pipeline
  NEW: { label: "New", tone: "blue" },
  CONTACTED: { label: "Contacted", tone: "blue" },
  INTERESTED: { label: "Interested", tone: "orange" },
  COUNSELLING: { label: "Counselling", tone: "orange" },
  APPLICATION: { label: "Application", tone: "navy" },
  ADMITTED: { label: "Admitted", tone: "green" },
  LOST: { label: "Lost", tone: "red" },
  NOT_INTERESTED: { label: "Not interested", tone: "gray" },
  // Applications
  DRAFT: { label: "Draft", tone: "gray" },
  SUBMITTED: { label: "Submitted", tone: "blue" },
  IN_REVIEW: { label: "In review", tone: "orange" },
  OFFER: { label: "Offer received", tone: "green" },
  REJECTED: { label: "Not selected", tone: "red" },
  // Commission (DEMO screens must always label "received" as demo)
  NOT_ELIGIBLE: { label: "Not eligible", tone: "gray" },
  ELIGIBLE: { label: "Eligible", tone: "blue" },
  INVOICED: { label: "Invoiced", tone: "orange" },
  PARTIALLY_RECEIVED: { label: "Partly received", tone: "orange" },
  RECEIVED: { label: "Received", tone: "green" },
  DISPUTED: { label: "Disputed", tone: "red" },
  WRITTEN_OFF: { label: "Written off", tone: "gray" },
  // Advertisements: approval, lifecycle and payment
  PENDING_APPROVAL: { label: "Pending approval", tone: "orange" },
  APPROVED: { label: "Approved", tone: "green" },
  AD_REJECTED: { label: "Rejected", tone: "red" },
  SCHEDULED: { label: "Scheduled", tone: "blue" },
  PAUSED: { label: "Paused", tone: "gray" },
  EXPIRED: { label: "Expired", tone: "gray" },
  UNPAID: { label: "Unpaid", tone: "gray" },
  PAYMENT_PENDING: { label: "Pending confirmation", tone: "orange" },
  PAYMENT_CONFIRMED: { label: "Payment confirmed", tone: "green" },
  // General
  ACTIVE: { label: "Active", tone: "green" },
  INACTIVE: { label: "Inactive", tone: "gray" },
  PENDING: { label: "Pending", tone: "orange" },
  VERIFIED: { label: "Verified", tone: "green" },
  UNVERIFIED: { label: "Unverified", tone: "gray" },
} as const satisfies Record<string, StatusInfo>;

export type StatusKey = keyof typeof statusMap;

/** Order of the lead pipeline (Kanban columns, funnel charts). */
export const leadPipeline: StatusKey[] = ["NEW", "CONTACTED", "INTERESTED", "COUNSELLING", "APPLICATION", "ADMITTED"];
export const leadClosed: StatusKey[] = ["LOST", "NOT_INTERESTED"];
