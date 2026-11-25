import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { siteConfig, whatsappLink } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Book a free counselling session with College Today by form, phone or WhatsApp.",
};

const details = [
  { icon: Phone, label: "Phone", value: siteConfig.phones.map((p) => p.display).join(" · "), href: siteConfig.phoneHref },
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: MapPin, label: "Office", value: siteConfig.address },
  { icon: Clock, label: "Working hours", value: siteConfig.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact Us"
        description="Questions about courses, colleges or fees? Reach out and a counsellor will get back to you."
      />
      <Section tone="soft">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="min-w-0">
            <h2 className="font-display text-3xl text-navy-900 sm:text-4xl">Let&apos;s talk about your future</h2>
            <p className="mt-3 text-navy-700/80">
              Visit our office, call, or message us. We usually respond within a few hours on working days.
            </p>
            <ul className="mt-8 space-y-4">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-card">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-saffron-400">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="min-w-0 break-words">
                    <p className="text-xs uppercase tracking-wider text-navy-500">{label}</p>
                    {href ? (
                      <a href={href} className="font-medium text-navy-900 hover:text-saffron-700">{value}</a>
                    ) : (
                      <p className="font-medium text-navy-900">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <Button href={whatsappLink()} external variant="whatsapp" size="lg" className="mt-6 w-full sm:w-auto">
              <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
            </Button>
          </div>
          <EnquiryForm id="enquiry" />
        </div>
      </Section>
    </>
  );
}
