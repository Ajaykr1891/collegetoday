import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with College Today on WhatsApp"
      data-floating
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#0f7a41] text-white shadow-lg shadow-black/20 transition hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}
