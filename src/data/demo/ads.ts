import type { StatusKey } from "@/lib/status";

// DEMO DATA for the advertisement module. Advertisers are the fictional sample
// colleges, prices are placeholders the owner will replace, and impressions and
// clicks are invented. Nothing here is a real campaign or a real payment.

export type PlacementId = "P1" | "P2" | "P3" | "P4";

export interface Placement {
  id: PlacementId;
  name: string;
  where: string;
  maxAds: number;
  rotation: string;
  desktopSize: string;
  mobileSize: string;
  enabled: boolean;
}

export const placements: Placement[] = [
  { id: "P1", name: "Homepage Main Banner", where: "Homepage, below the search box", maxAds: 5, rotation: "Carousel", desktopSize: "1200 x 360", mobileSize: "640 x 520", enabled: true },
  { id: "P2", name: "Homepage Featured College Banner", where: "Homepage, in a labelled Sponsored block beside Featured Colleges", maxAds: 3, rotation: "Carousel", desktopSize: "1200 x 300", mobileSize: "640 x 480", enabled: true },
  { id: "P3", name: "College Listing / Search Results Banner", where: "Above the college lists (never inside the organic results)", maxAds: 3, rotation: "Carousel", desktopSize: "1200 x 240", mobileSize: "640 x 400", enabled: true },
  { id: "P4", name: "Course and Admission Pages Banner", where: "Course, admission and process pages", maxAds: 3, rotation: "Carousel", desktopSize: "1200 x 240", mobileSize: "640 x 400", enabled: true },
];

export interface AdPackage {
  id: string;
  name: string;
  description: string;
  placementIds: PlacementId[];
  days: number;
  /** Placeholder price in rupees. The owner decides real prices. */
  price: number;
}

export const adPackages: AdPackage[] = [
  { id: "basic", name: "Basic", description: "One placement, short run.", placementIds: ["P4"], days: 30, price: 15000 },
  { id: "standard", name: "Standard", description: "Two placements, medium run.", placementIds: ["P3", "P4"], days: 60, price: 35000 },
  { id: "premium", name: "Premium", description: "Homepage plus listing placements, longer run.", placementIds: ["P1", "P3", "P4"], days: 90, price: 60000 },
  { id: "exclusive", name: "Exclusive", description: "Sole sponsor of one placement for the period.", placementIds: ["P1"], days: 90, price: 100000 },
];

export interface Advertiser {
  id: string;
  name: string;
  type: "College" | "Other";
  contactName: string;
  email: string;
  collegeSlug?: string;
  agreementRef?: string;
  status: "ACTIVE" | "INACTIVE";
}

export const advertisers: Advertiser[] = [
  { id: "adv1", name: "Himalaya Institute of Technology", type: "College", contactName: "Marketing Desk (demo)", email: "marketing@example.edu.in", collegeSlug: "himalaya-institute-of-technology", agreementRef: "DEMO-AGR-001", status: "ACTIVE" },
  { id: "adv2", name: "Sunrise University of Management", type: "College", contactName: "Admissions Office (demo)", email: "admissions@example.edu.in", collegeSlug: "sunrise-university-of-management", agreementRef: "DEMO-AGR-002", status: "ACTIVE" },
  { id: "adv3", name: "Capital School of Law", type: "College", contactName: "Outreach Team (demo)", email: "outreach@example.edu.in", collegeSlug: "capital-school-of-law", status: "ACTIVE" },
  { id: "adv4", name: "Lotus Medical College", type: "College", contactName: "Admissions Office (demo)", email: "info@example.edu.in", collegeSlug: "lotus-medical-college", status: "ACTIVE" },
  { id: "adv5", name: "Deccan State University", type: "College", contactName: "PR Office (demo)", email: "pr@example.edu.in", collegeSlug: "deccan-state-university", status: "INACTIVE" },
];

export type ApprovalStatus = "DRAFT" | "PENDING_APPROVAL" | "APPROVED" | "AD_REJECTED";
export type Lifecycle = "ACTIVE" | "PAUSED";
export type PaymentStatus = "UNPAID" | "INVOICED" | "PAYMENT_PENDING" | "PAYMENT_CONFIRMED";

export interface Ad {
  id: string;
  name: string;
  advertiserId: string;
  headline: string;
  description: string;
  /** https URL or an internal path starting with "/". */
  destinationUrl: string;
  placement: PlacementId;
  targetCourse?: string;
  targetState?: string;
  targetCity?: string;
  startDate: string;
  endDate: string;
  packageId: string;
  price: number;
  paymentStatus: PaymentStatus;
  /** Reference and date exist only when payment is confirmed. */
  paymentReference?: string;
  approvalStatus: ApprovalStatus;
  rejectionReason?: string;
  lifecycle: Lifecycle;
  desktopImage?: string;
  mobileImage?: string;
  impressions: number;
  clicks: number;
}

const u = (id: string, w: number, h: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
const campus = (w: number, h: number) => u("1635246550194-11af93a2763f", w, h);
const classroom = (w: number, h: number) => u("1682962232755-f1d051ddb638", w, h);
const library = (w: number, h: number) => u("1562774053-701939374585", w, h);

export const ads: Ad[] = [
  { id: "AD-001", name: "Himalaya engineering awareness", advertiserId: "adv1", headline: "Explore B.Tech and M.Tech programmes", description: "Learn about engineering and computing programmes and how to apply.", destinationUrl: "/colleges/himalaya-institute-of-technology", placement: "P1", startDate: "2026-11-01", endDate: "2027-03-31", packageId: "premium", price: 60000, paymentStatus: "PAYMENT_CONFIRMED", paymentReference: "DEMO-PAY-A01", approvalStatus: "APPROVED", lifecycle: "ACTIVE", desktopImage: campus(1200, 360), mobileImage: campus(640, 520), impressions: 18420, clicks: 312 },
  { id: "AD-002", name: "Sunrise management open day", advertiserId: "adv2", headline: "Business and management programmes", description: "Find out about BBA, MBA and PGDM options and what the application involves.", destinationUrl: "/colleges/sunrise-university-of-management", placement: "P1", startDate: "2026-11-10", endDate: "2027-02-28", packageId: "premium", price: 60000, paymentStatus: "INVOICED", approvalStatus: "APPROVED", lifecycle: "ACTIVE", desktopImage: classroom(1200, 360), mobileImage: classroom(640, 520), impressions: 12950, clicks: 201 },
  { id: "AD-003", name: "Capital law featured", advertiserId: "adv3", headline: "Study law: programmes and application help", description: "BA LLB, BBA LLB and LLM programmes. Read what to check before you apply.", destinationUrl: "/colleges/capital-school-of-law", placement: "P2", startDate: "2026-11-05", endDate: "2027-01-31", packageId: "standard", price: 35000, paymentStatus: "PAYMENT_PENDING", approvalStatus: "APPROVED", lifecycle: "ACTIVE", desktopImage: library(1200, 300), mobileImage: library(640, 480), impressions: 9120, clicks: 144 },
  { id: "AD-004", name: "Lotus medical pathways", advertiserId: "adv4", headline: "Medical and allied health courses", description: "Understand MBBS, BDS and nursing pathways, entrance exams and counselling.", destinationUrl: "/colleges/lotus-medical-college", placement: "P4", targetCourse: "Medical & Allied Health", startDate: "2026-11-01", endDate: "2027-02-15", packageId: "basic", price: 15000, paymentStatus: "UNPAID", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 4310, clicks: 61 },
  { id: "AD-005", name: "Himalaya engineering - course pages", advertiserId: "adv1", headline: "Thinking of engineering? See the programmes", description: "A look at B.Tech programmes and the admission route.", destinationUrl: "/colleges/himalaya-institute-of-technology", placement: "P4", targetCourse: "Engineering & Technology", startDate: "2026-11-01", endDate: "2027-03-31", packageId: "premium", price: 0, paymentStatus: "PAYMENT_CONFIRMED", paymentReference: "DEMO-PAY-A01", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 3890, clicks: 70 },
  { id: "AD-006", name: "Capital law - Bihar students", advertiserId: "adv3", headline: "Law programmes for students in Bihar", description: "Information for students considering a law degree.", destinationUrl: "/colleges/capital-school-of-law", placement: "P3", targetState: "Bihar", startDate: "2026-11-15", endDate: "2027-01-15", packageId: "standard", price: 0, paymentStatus: "PAYMENT_PENDING", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 2210, clicks: 36 },
  { id: "AD-007", name: "Sunrise listing banner", advertiserId: "adv2", headline: "Compare management programmes", description: "See what a management degree involves and how to apply.", destinationUrl: "/colleges/sunrise-university-of-management", placement: "P3", startDate: "2026-11-05", endDate: "2027-02-05", packageId: "standard", price: 0, paymentStatus: "INVOICED", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 7040, clicks: 98 },
  { id: "AD-008", name: "Deccan welcome campaign", advertiserId: "adv5", headline: "Arts, science and commerce programmes", description: "A state university offering a range of undergraduate programmes.", destinationUrl: "/colleges/deccan-state-university", placement: "P1", startDate: "2026-08-01", endDate: "2026-10-31", packageId: "basic", price: 15000, paymentStatus: "PAYMENT_CONFIRMED", paymentReference: "DEMO-PAY-A08", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 15880, clicks: 240 },
  { id: "AD-009", name: "Coastal design spotlight", advertiserId: "adv3", headline: "Design and communication programmes", description: "Explore creative courses and portfolio tips.", destinationUrl: "/colleges/coastal-arts-and-design-institute", placement: "P2", startDate: "2026-12-01", endDate: "2027-02-28", packageId: "standard", price: 35000, paymentStatus: "UNPAID", approvalStatus: "PENDING_APPROVAL", lifecycle: "ACTIVE", impressions: 0, clicks: 0 },
  { id: "AD-010", name: "Sunrise paused campaign", advertiserId: "adv2", headline: "Postgraduate management options", description: "Learn about PG management programmes.", destinationUrl: "/colleges/sunrise-university-of-management", placement: "P1", startDate: "2026-11-01", endDate: "2027-01-31", packageId: "premium", price: 60000, paymentStatus: "INVOICED", approvalStatus: "APPROVED", lifecycle: "PAUSED", impressions: 2200, clicks: 28 },
  { id: "AD-011", name: "Lotus draft", advertiserId: "adv4", headline: "Nursing and allied health", description: "Draft creative, not yet submitted.", destinationUrl: "/colleges/lotus-medical-college", placement: "P4", startDate: "2027-01-01", endDate: "2027-03-31", packageId: "basic", price: 15000, paymentStatus: "UNPAID", approvalStatus: "DRAFT", lifecycle: "ACTIVE", impressions: 0, clicks: 0 },
  { id: "AD-012", name: "Capital 'best law college' attempt", advertiserId: "adv3", headline: "India's best law college", description: "Top ranked for placements.", destinationUrl: "/colleges/capital-school-of-law", placement: "P1", startDate: "2026-12-01", endDate: "2027-02-28", packageId: "exclusive", price: 100000, paymentStatus: "UNPAID", approvalStatus: "AD_REJECTED", rejectionReason: "Contains an unverifiable ranking and placement claim. Remove it and resubmit.", lifecycle: "ACTIVE", impressions: 0, clicks: 0 },
  { id: "AD-013", name: "Himalaya spring intake", advertiserId: "adv1", headline: "Applications for the next intake", description: "Check programmes and how to apply for the next intake.", destinationUrl: "/colleges/himalaya-institute-of-technology", placement: "P1", startDate: "2027-02-01", endDate: "2027-05-31", packageId: "premium", price: 60000, paymentStatus: "UNPAID", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 0, clicks: 0 },
  { id: "AD-014", name: "Capital law admission guide", advertiserId: "adv3", headline: "Considering law? See the programmes and how to apply", description: "Read about law programmes, the entrance route and what to check before you apply.", destinationUrl: "/colleges/capital-school-of-law", placement: "P4", startDate: "2026-11-10", endDate: "2027-02-10", packageId: "standard", price: 0, paymentStatus: "PAYMENT_PENDING", approvalStatus: "APPROVED", lifecycle: "ACTIVE", impressions: 1860, clicks: 22 },
];

export const getAd = (id: string) => ads.find((a) => a.id === id);
export const getAdvertiser = (id: string) => advertisers.find((a) => a.id === id);
export const getPackage = (id: string) => adPackages.find((p) => p.id === id);
export const getPlacement = (id: PlacementId) => placements.find((p) => p.id === id);

const day = (iso: string) => new Date(`${iso}T00:00:00+05:30`).getTime();
const endOfDay = (iso: string) => new Date(`${iso}T23:59:59+05:30`).getTime();

/**
 * The rule that decides what the PUBLIC site may show: approved, active
 * (not paused) and today is inside the start and end dates. Expired,
 * scheduled, paused, pending, draft and rejected ads never pass.
 */
export function isLive(ad: Ad, now: Date = new Date()): boolean {
  return ad.approvalStatus === "APPROVED" && ad.lifecycle === "ACTIVE" && now.getTime() >= day(ad.startDate) && now.getTime() <= endOfDay(ad.endDate);
}

/** One status for admin lists: expired and scheduled come from the dates, not from typing. */
export function effectiveStatus(ad: Ad, now: Date = new Date()): StatusKey {
  if (ad.approvalStatus !== "APPROVED") return ad.approvalStatus;
  if (now.getTime() > endOfDay(ad.endDate)) return "EXPIRED";
  if (now.getTime() < day(ad.startDate)) return "SCHEDULED";
  return ad.lifecycle === "PAUSED" ? "PAUSED" : "ACTIVE";
}

export const ctr = (clicks: number, impressions: number) => (impressions ? (clicks / impressions) * 100 : 0);

export interface AdContext {
  course?: string;
  state?: string;
  city?: string;
}

/** An ad with no targeting shows to everyone. A targeted ad shows only when the page context matches. */
export function matchesTarget(ad: Ad, ctx: AdContext = {}): boolean {
  return (!ad.targetCourse || ad.targetCourse === ctx.course) && (!ad.targetState || ad.targetState === ctx.state) && (!ad.targetCity || ad.targetCity === ctx.city);
}

/** What the public site may show for one placement, in a stable order, capped at the placement's limit. */
export function eligibleAds(placementId: PlacementId, ctx: AdContext = {}, now: Date = new Date()): Ad[] {
  const placement = getPlacement(placementId);
  if (!placement?.enabled) return [];
  return ads.filter((a) => a.placement === placementId && isLive(a, now) && matchesTarget(a, ctx)).slice(0, placement.maxAds);
}
