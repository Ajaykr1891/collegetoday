import type { Metadata } from "next";
import { ContentPage } from "@/components/templates/ContentPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Important notes about the information, listings and tools on the College Today website.",
  robots: { index: false },
};

export default function DisclaimerPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Disclaimer"
      description="Please read this before relying on anything on this website."
      updated="25 Nov 2026 (draft)"
      draft
    >
      <h2>Information may be incomplete or out of date</h2>
      <p>We try to be helpful and accurate, but colleges, courses, fees, exams and rules change often. Always check details with the institution or the official authority before you make a decision or a payment.</p>

      <h2>College listings</h2>
      <p>University listings on this website are compiled from lists published by the UGC and other public sources. They are labelled with their source and have <strong>not been verified</strong> by College Today. A listing does not mean that a college is recommended by us, ranked, or partnered with us.</p>

      <h2>No rankings, no guarantees</h2>
      <p>We do not publish college rankings. We do not guarantee admission, scholarships, placements or any outcome.</p>

      <h2>Demo and sample content</h2>
      <p>Pages, colleges, articles, dates and numbers marked DEMO or Sample are examples used to show how the website will look. They are not real and must not be relied upon.</p>

      <h2>Tools and quizzes</h2>
      <p>Our calculators, checkers and quizzes give general or illustrative results. They are not advice, predictions or official assessments.</p>

      <h2>Advertisements and sponsored content</h2>
      <p>Any paid placement will be labelled Sponsored or Advertisement. A sponsored item is not an endorsement or a recommendation by College Today.</p>

      <h2>Links to other websites</h2>
      <p>Links to external websites are provided for convenience. We are not responsible for their content or their privacy practices.</p>

      <h2>Not professional advice</h2>
      <p>Nothing on this website is legal, financial or professional advice. Consult a suitable professional where needed.</p>

      <h2>Contact</h2>
      <p>If you notice incorrect information, please tell us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> so we can look into it.</p>
    </ContentPage>
  );
}
