import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
          "Hello, I'd like to book a stay at Global Hotels Nigeria.",
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-luxe hover:scale-110 transition-transform"
        style={{ width: 52, height: 52 }}
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href={`tel:${SITE.phone}`}
        aria-label="Call us"
        className="rounded-full bg-gradient-gold text-onyx flex items-center justify-center shadow-gold hover:scale-110 transition-transform"
        style={{ width: 52, height: 52 }}
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}