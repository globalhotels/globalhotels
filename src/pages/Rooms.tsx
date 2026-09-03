import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookingForm } from "@/components/site/BookingForm";
import { RoomCard } from "@/components/site/RoomCard";
import { HOTELS, SITE, enquiryLink, naira, priceFrom } from "@/lib/site";

export default function RoomsPage() {
  const [filter, setFilter] = useState<string>("all");
  const shown = filter === "all" ? HOTELS : HOTELS.filter((h) => h.slug === filter);

  return (
    <SiteLayout>
      <section className="pt-36 pb-10 bg-onyx text-white">
        <div className="container-luxe">
          <div className="gold-divider mb-5">Rooms & rates</div>
          <h1 className="text-4xl md:text-6xl text-white leading-tight max-w-3xl">
            Every room, every price — in one place
          </h1>
          <p className="mt-5 text-white/75 max-w-2xl">
            11 room types across our three Abeokuta hotels, from <span className="font-serif font-semibold text-white">{naira(20500)}</span> to <span className="font-serif font-semibold text-white">{naira(50000)}</span> per night.
            Choose a room and book it directly on WhatsApp.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            {[{ slug: "all", name: "All hotels" }, ...HOTELS].map((h) => (
              <button
                key={h.slug}
                onClick={() => setFilter(h.slug)}
                className={`px-5 py-3 text-xs font-semibold tracking-[0.2em] uppercase border transition ${
                  filter === h.slug
                    ? "bg-gradient-gold text-onyx border-gold"
                    : "border-white/20 text-white/80 hover:border-gold hover:text-gold"
                }`}
              >
                {h.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-onyx pb-16">
        <div className="container-luxe pt-10">
          <BookingForm defaultHotel={filter === "all" ? HOTELS[0].slug : filter} key={filter} />
        </div>
      </section>

      {shown.map((hotel, idx) => (
        <section key={hotel.slug} className={`py-16 md:py-20 ${idx % 2 === 1 ? "bg-secondary" : ""}`}>
          <div className="container-luxe">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <div className="gold-divider mb-4">{hotel.badge}</div>
                <h2 className="text-3xl md:text-4xl">{hotel.name}</h2>
                <p className="text-muted-foreground text-sm mt-2 max-w-xl">{hotel.tagline} · <span className="font-semibold text-foreground">From {naira(priceFrom(hotel))} per night</span></p>
              </div>
              <Link
                to={`/hotels/${hotel.slug}`}
                className="px-6 py-3.5 border border-foreground/20 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase transition"
              >
                About {hotel.name}
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hotel.rooms.map((r) => (
                <RoomCard key={r.name} room={r} hotelName={hotel.name} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 bg-gradient-dark text-white text-center">
        <div className="container-luxe max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl text-white mb-5">Not sure which room to pick?</h2>
          <p className="text-white/75 mb-9">Tell us your dates and budget — we'll recommend the best available room.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={enquiryLink()} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
              <MessageCircle className="w-4 h-4" /> Chat with us
            </a>
            <a href={`tel:${SITE.phone}`} className="px-8 py-4 border border-gold text-gold text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
              <Phone className="w-4 h-4" /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
