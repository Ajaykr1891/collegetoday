import type { Metadata } from "next";
import { ContentPage } from "@/components/templates/ContentPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms for using the College Today website and counselling services.",
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Terms and Conditions"
      description="The rules for using this website and our counselling services."
      updated="25 Nov 2026 (draft)"
      draft
    >
      <h2>Using this website</h2>
      <p>By using collegetoday.in you agree to these terms. If you do not agree, please do not use the website. You must use it lawfully and must not misuse it, attempt to disrupt it, or try to gain unauthorised access.</p>

      <h2>General guidance only</h2>
      <p>The information on this website, including college listings, course descriptions, exam guides and tools, is general guidance. It may be incomplete or out of date. It is not professional, legal or financial advice. Please confirm important details such as fees, eligibility, dates and recognition directly with the institution or the official authority.</p>

      <h2>No guarantee of admission</h2>
      <p>College Today does not guarantee admission to any college, course or scholarship, or any particular result. Admission decisions are made by the institutions.</p>

      <h2>Counselling services</h2>
      <p>We offer admission counselling and application assistance. Any charges for services will be explained and agreed in writing before you pay. The final decision about where to apply and which offer to accept is always yours.</p>

      <h2>Your information</h2>
      <p>You agree to give us accurate information. How we handle it is described in our <a href="/privacy-policy">Privacy Policy</a>.</p>

      <h2>Third-party and sponsored content</h2>
      <p>The website may link to other websites, and may show advertisements or sponsored listings. Paid content will be labelled Sponsored or Advertisement. We do not control third-party websites and are not responsible for their content.</p>

      <h2>Demo and sample content</h2>
      <p>Some pages use sample or demo content to show how the website works. These are clearly labelled and must not be treated as real information.</p>

      <h2>Intellectual property</h2>
      <p>The College Today name, logo, design and original content belong to College Today or its licensors. You may not copy or reuse them for commercial purposes without permission.</p>

      <h2>Limits of our responsibility</h2>
      <p>To the extent permitted by law, College Today is not responsible for losses arising from your reliance on information on this website or from decisions you make about colleges, courses or fees. Nothing in these terms limits any right you have under law that cannot be limited.</p>

      <h2>Changes</h2>
      <p>We may update these terms. Continuing to use the website after a change means you accept the updated terms.</p>

      <h2>Contact</h2>
      <p>
        {siteConfig.name}, {siteConfig.address}.<br />
        Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>

      <h2>For the owner and your lawyer to confirm before launch</h2>
      <ul>
        <li>Governing law and the courts that will handle disputes.</li>
        <li>Your fee, refund and cancellation terms for counselling services.</li>
        <li>How commissions from colleges are disclosed to students.</li>
        <li>The rules and labelling for sponsored listings and advertisements.</li>
        <li>That the limitation-of-liability wording is valid and sufficient.</li>
      </ul>
    </ContentPage>
  );
}
