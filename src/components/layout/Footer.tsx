import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappLink } from "@/data/site";
import { isGroup, legalLinks, mainNav } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

const colTitle = "mb-5 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400";
const linkClass = "block py-2.5 text-sm text-navy-200 transition hover:text-white lg:py-1.5";

// Footer columns reuse the header menu so the two can never drift apart.
const groups = mainNav.filter(isGroup);

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-200">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              {siteConfig.tagline} College Today offers education counselling and admission assistance for students across India.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-saffron-400 hover:text-saffron-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Chat on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4">
            {groups.slice(0, 3).map((g) => (
              <div key={g.label}>
                <h2 className={colTitle}>{g.label}</h2>
                <ul className="space-y-0.5">
                  {g.children.slice(0, 7).map((c) => (
                    <li key={c.href}><Link href={c.href} className={linkClass}>{c.label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <h2 className={colTitle}>Get in touch</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" aria-hidden /><span className="flex flex-col gap-1">{siteConfig.phones.map((p) => (<a key={p.href} href={p.href} className="block py-2.5 hover:text-white lg:py-1">{p.display}</a>))}</span></li>
                <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" aria-hidden /><a href={`mailto:${siteConfig.email}`} className="inline-block break-all py-2.5 hover:text-white lg:py-0">{siteConfig.email}</a></li>
                <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" aria-hidden />{siteConfig.address}</li>
                <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" aria-hidden />{siteConfig.hours}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-x-10 gap-y-3 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {groups.slice(3).map((g) => (
            <div key={g.label}>
              <h2 className={colTitle}>{g.label}</h2>
              <ul className="space-y-0.5">
                {g.children.map((c) => (
                  <li key={c.href}><Link href={c.href} className={linkClass}>{c.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className={colTitle}>Legal</h2>
            <ul className="space-y-0.5">
              {legalLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} College Today · collegetoday.in. All rights reserved.</p>
          <p className="max-w-xl text-navy-300 sm:text-right">
            University listings are compiled from UGC&apos;s published lists and may be out of date; testimonials and sample content are marked demo. College Today does not guarantee admission.
          </p>
        </Container>
      </div>
    </footer>
  );
}
