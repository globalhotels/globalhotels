import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookingForm } from "@/components/site/BookingForm";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — Global Hotels Nigeria" },
      { name: "description", content: "Reach our reservations team in Ibara GRA, Abeokuta. Call, WhatsApp or send a message." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <section className="pt-40 pb-12 bg-onyx text-white">
        <div className="container-luxe max-w-3xl text-center">
          <div className="gold-divider mb-5 justify-center">Reservations & Enquiries</div>
          <h1 className="text-4xl md:text-6xl text-white leading-tight">Book Your Stay Today</h1>
          <p className="mt-5 text-white/70 text-lg">Our dedicated team is always available to make your stay memorable.</p>
        </div>
      </section>

      <section className="bg-onyx pb-20">
        <div className="container-luxe"><BookingForm /></div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe grid lg:grid-cols-2 gap-12">
          <div>
            <div className="gold-divider mb-5">Get in Touch</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-8">We're here, 24/7.</h2>
            <ul className="space-y-5 mb-10">
              <li className="flex gap-4"><MapPin className="w-5 h-5 text-gold mt-1" /> <span>{SITE.location}</span></li>
              <li className="flex gap-4"><Phone className="w-5 h-5 text-gold mt-1" /> <a className="hover:text-gold" href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></li>
              <li className="flex gap-4"><Mail className="w-5 h-5 text-gold mt-1" /> <a className="hover:text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <div className="flex gap-3 flex-wrap">
              <a href={`tel:${SITE.phone}`} className="px-6 py-3 bg-gradient-gold text-onyx text-sm tracking-[0.2em] uppercase flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call
              </a>
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-gold text-gold text-sm tracking-[0.2em] uppercase flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="bg-card border border-border p-7 space-y-5"
          >
            <h3 className="text-2xl">Send us a message</h3>
            {sent ? (
              <p className="text-gold">Thank you — we'll be in touch shortly.</p>
            ) : (
              <>
                <input required placeholder="Your name" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm" />
                <input required type="email" placeholder="Email address" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm" />
                <input placeholder="Phone (optional)" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm" />
                <textarea required rows={4} placeholder="How can we help?" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm resize-none" />
                <button className="w-full py-4 bg-gradient-gold text-onyx text-sm tracking-[0.2em] uppercase">Send Message</button>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-luxe">
          <div className="aspect-[21/9] w-full overflow-hidden border border-border shadow-luxe">
            <iframe title="Map" src="https://www.google.com/maps?q=Ibara+GRA+Abeokuta&output=embed" className="w-full h-full" loading="lazy" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}