import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/data/site";

/** Compact closing banner used at the bottom of inner pages. */
export function ContactCTA() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-white sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-navy-500/40 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display max-w-xl text-balance text-3xl leading-tight sm:text-4xl">
                Ready to start your college journey?
              </h2>
              <p className="mt-3 max-w-md text-navy-200">
                Talk to a counsellor today. It&apos;s free, friendly and there&apos;s no obligation.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href="/contact#enquiry" size="lg">Free Counselling</Button>
              <Button href={whatsappLink()} external variant="whatsapp" size="lg">
                <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
