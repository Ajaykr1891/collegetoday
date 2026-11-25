import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { images, siteConfig, whatsappLink } from "@/data/site";

const items = [
  { icon: Phone, label: "Call", value: siteConfig.phones.map((p) => p.display).join(" · "), href: siteConfig.phoneHref },
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Clock, label: "Hours", value: siteConfig.hours },
  { icon: MapPin, label: "Office", value: siteConfig.address },
];

/** Homepage counselling enquiry: copy + contact on navy, premium form card. */
export function EnquirySection() {
  return (
    <section id="enquiry" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <Image src={images.library} alt="" fill sizes="100vw" className="object-cover opacity-[0.12] mix-blend-luminosity" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(36,107,206,0.4),transparent_55%)]" />
      <Container className="relative grid items-start gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">
            <span className="h-0.5 w-8 bg-saffron-500" aria-hidden /> Free Counselling
          </p>
          <h2 className="font-display mt-5 text-balance text-4xl leading-[1.08] sm:text-5xl">
            Ready to start your college journey?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-navy-200">
            Share a few details and a counsellor will get in touch. It&apos;s free, friendly and there&apos;s no
            obligation.
          </p>
          <ul className="mt-9 space-y-5">
            {items.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-saffron-400">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-navy-300">{label}</p>
                  {href ? (
                    <a href={href} className="break-words font-semibold hover:text-saffron-400">{value}</a>
                  ) : (
                    <p className="font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Button href={whatsappLink()} external variant="whatsapp" size="lg" className="mt-9 w-full sm:w-auto">
            <MessageCircle className="h-5 w-5" aria-hidden /> Chat on WhatsApp
          </Button>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm id="enquiry-form" />
        </div>
      </Container>
    </section>
  );
}
