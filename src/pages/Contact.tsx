import { useState } from "react";
import { Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookingForm } from "@/components/site/BookingForm";
import { SectionHeader } from "@/components/site/SectionHeader";
import { HOTELS, SITE, enquiryLink, mapDirections, mapEmbed, naira, priceFrom } from "@/lib/site";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SiteLayout>
      <section className="pt-36 pb-12 bg-onyx text-white">
        <div className="container-luxe max-w-3xl text-center">
          <div className="gold-divider mb-5 justify-center">Reservations & enquiries</div>
          <h1 className="text-4xl md:text-6xl text-white leading-tight">Book your stay today</h1>
          <p className="mt-5 text-white/75 text-lg">
            Call, WhatsApp or send us a message — our reception answers 24 hours a day.
          </p>
        </div>
      </section>

      <section className="bg-onyx pb-20">
        <div className="container-luxe"><BookingForm /></div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe grid lg:grid-cols-2 gap-12">
          <div>
            <div className="gold-divider mb-5">Get in touch</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-8">We're here, 24/7.</h2>
            <ul className="space-y-5 mb-10">
              <li className="flex gap-4"><MapPin className="w-5 h-5 text-gold mt-1 shrink-0" /> <span>{SITE.location}</span></li>
              <li className="flex gap-4"><Phone className="w-5 h-5 text-gold mt-1 shrink-0" /> <a className="hover:text-gold" href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></li>
              <li className="flex gap-4"><Mail className="w-5 h-5 text-gold mt-1 shrink-0" /> <a className="hover:text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <div className="flex gap-3 flex-wrap">
              <a href={`tel:${SITE.phone}`} className="px-6 py-3.5 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call now
              </a>
              <a href={enquiryLink()} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 border border-gold text-gold text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="bg-card border border-border p-7 space-y-5">
            <h2 className="text-2xl">Send us a message</h2>
            {sent ? (
              <p className="text-gold">Thank you — we'll be in touch shortly. For an instant reply, message us on WhatsApp.</p>
            ) : (
              <>
                <input required placeholder="Your name" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm" />
                <input required type="email" placeholder="Email address" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm" />
                <input placeholder="Phone (optional)" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm" />
                <select className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm">
                  <option>Which hotel? — Any</option>
                  {HOTELS.map((h) => <option key={h.slug}>{h.name}</option>)}
                </select>
                <textarea required rows={4} placeholder="How can we help?" className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-sm resize-none" />
                <button className="w-full py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase">Send message</button>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-luxe">
          <SectionHeader eyebrow="Our addresses" title="Find each hotel" />
          <div className="grid lg:grid-cols-3 gap-8">
            {HOTELS.map((h) => (
              <div key={h.slug} className="border border-border bg-card overflow-hidden flex flex-col">
                <div className="aspect-[4/3] w-full">
                  <iframe title={`Map of ${h.name}`} src={mapEmbed(h.mapQuery)} className="w-full h-full" loading="lazy" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl mb-1">{h.name}</h3>
                  <p className="text-onyx text-xs tracking-[0.2em] uppercase mb-4 font-semibold">From <span className="font-serif text-lg font-semibold">{naira(priceFrom(h))}</span> / night</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{h.address}</p>
                  <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                    <a href={mapDirections(h.mapQuery)} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-3 border border-foreground/20 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase text-center flex items-center justify-center gap-2 transition">
                      <Navigation className="w-4 h-4" /> Directions
                    </a>
                    <a href={enquiryLink(h.name)} target="_blank" rel="noopener noreferrer" className="flex-1 px-4 py-3 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase text-center transition">
                      Book now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
