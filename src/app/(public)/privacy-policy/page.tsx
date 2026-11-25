import type { Metadata } from "next";
import { ContentPage } from "@/components/templates/ContentPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How College Today collects, uses and protects the information you share with us.",
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return (
    <ContentPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="What information we collect, why we collect it, and the choices you have."
      updated="25 Nov 2026 (draft)"
      draft
    >
      <h2>Who we are</h2>
      <p>College Today (collegetoday.in) is an education counselling service that helps students across India find suitable courses and colleges and assists with applications. In this policy, &ldquo;we&rdquo; means College Today.</p>

      <h2>Information we collect</h2>
      <p>When you fill in an enquiry form, we ask for:</p>
      <ul>
        <li>your name, mobile number and email address;</li>
        <li>the course you are interested in and your city;</li>
        <li>any message you choose to write, which may include your marks or budget.</li>
      </ul>
      <p>We ask only for what we need to help you. Please do not send identity documents or sensitive details through the enquiry form.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>to contact you about your enquiry and provide counselling;</li>
        <li>to suggest courses and colleges and help with applications;</li>
        <li>to keep records of our conversations so we can help you consistently;</li>
        <li>to improve our website and services.</li>
      </ul>

      <h2>Contacting you and your consent</h2>
      <p>We contact you by phone, WhatsApp, SMS or email only if you have agreed to this when submitting the form. You can withdraw your consent at any time by telling us, and we will stop contacting you.</p>

      <h2>Who we share it with</h2>
      <p>We do not sell your personal information. We will tell you before sharing your details with a college or other organisation you have asked us to approach for you. We may also share information where the law requires it.</p>

      <h2>How long we keep it</h2>
      <p>We keep your information for as long as it is needed for the purposes above, or as the law requires, and then delete or anonymise it.</p>

      <h2>How we protect it</h2>
      <p>We use reasonable technical and organisational measures to protect your information and limit access to the staff who need it. No system is completely secure, so please share only what is necessary.</p>

      <h2>Websites and cookies</h2>
      <p>Some images on this website are loaded from third-party image servers, which can see your IP address when you load a page. If we add analytics or other cookies in future, we will update this policy and ask for your consent where required.</p>

      <h2>Children and students under 18</h2>
      <p>If you are under 18, please ask a parent or guardian to read this policy and to be involved when you contact us.</p>

      <h2>Your rights</h2>
      <p>You may ask us to tell you what information we hold about you, correct it, delete it, or stop using it, and you may withdraw your consent. To do so, contact us using the details below.</p>

      <h2>Contact us</h2>
      <p>
        {siteConfig.name}, {siteConfig.address}.<br />
        Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a><br />
        Phone: {siteConfig.phones.map((p) => p.display).join(", ")}
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

      <h2>For the owner and your lawyer to confirm before launch</h2>
      <ul>
        <li>How long you will keep enquiry data, and who handles deletion requests.</li>
        <li>Whether and when you share student details with colleges, and the wording of that consent.</li>
        <li>Name and contact of a grievance contact for data requests.</li>
        <li>Any analytics, cookies or messaging providers you will use.</li>
        <li>That this text meets the requirements of India&apos;s Digital Personal Data Protection Act, 2023 and any other law that applies to you.</li>
      </ul>
    </ContentPage>
  );
}
