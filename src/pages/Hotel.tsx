import { Link, Navigate, useParams } from "react-router-dom";
import { Check, MapPin, MessageCircle, Navigation, Phone, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookingForm } from "@/components/site/BookingForm";
import { SectionHeader } from "@/components/site/SectionHeader";
import { RoomCard } from "@/components/site/RoomCard";
import { PropertyStrip } from "@/components/site/PropertyStrip";
import { HOTELS, SITE, enquiryLink, getHotel, mapDirections, mapEmbed, naira, priceFrom } from "@/lib/site";

export default function HotelPage() {
  const { slug } = useParams<{ slug: string }>();
  if (slug === "peace-vil") return <Navigate to="/hotels/peace-villa" replace />;
  const hotel = getHotel(slug);

  if (!hotel) {
    return (
      <SiteLayout>
        <div className="container-luxe py-40 text-center">
          <h1 className="text-4xl mb-4">Hotel not found</h1>
          <Link to="/" className="text-gold underline">Back home</Link>
        </div>
      </SiteLayout>
    );
  }

  const others = HOTELS.filter((h) => h.slug !== hotel.slug);
  const overviewImages = hotel.gallery.length <= 2 ? hotel.gallery : hotel.gallery.slice(1, 5);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[85svh] flex items-end pb-14 md:pb-20 text-white">
        <div className="absolute inset-0">
          <img
            src={hotel.gallery[0]}
            alt={hotel.slug === "house-5" ? "House 5 guest room" : `${hotel.name} in Abeokuta`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-onyx/60" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="container-luxe relative z-10 animate-fade-up pt-32">
          <div className="gold-divider mb-5">{SITE.name} · {hotel.badge}</div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl max-w-3xl">{hotel.name}</h1>
          <p className="mt-4 text-lg md:text-xl text-white/85 max-w-2xl">{hotel.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-5 text-sm text-white/75">
            <span className="flex items-center gap-2 max-w-xl"><MapPin className="w-4 h-4 text-gold shrink-0" /> {hotel.address}</span>
            <span className="flex items-center gap-2"><Star className="w-4 h-4 text-gold" /> Rooms from <span className="font-serif text-lg font-semibold text-white">{naira(priceFrom(hotel))}</span> per night</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#rooms" className="px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase shadow-gold">
              View rooms & rates
            </a>
            <a
              href={enquiryLink(hotel.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/40 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase transition flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Book on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="bg-onyx relative z-20 pb-16">
        <div className="container-luxe -mt-10">
          <BookingForm defaultHotel={hotel.slug} />
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 md:py-28">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="gold-divider mb-5">Overview</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">About {hotel.name}</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{hotel.description}</p>
            <p className="text-muted-foreground leading-relaxed">{hotel.intro}</p>
            <div className="mt-7 flex gap-3 items-start">
              <MapPin className="w-5 h-5 text-gold mt-0.5 shrink-0" />
              <p className="text-sm text-muted-foreground leading-relaxed">{hotel.address}</p>
            </div>
            <a
              href={mapDirections(hotel.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-gold border-b border-gold pb-1"
            >
              <Navigation className="w-4 h-4" /> Get directions
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {overviewImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${hotel.name} room and facilities`}
                loading="lazy"
                className={`w-full h-44 md:h-56 object-cover ${i % 2 === 0 ? "md:translate-y-6" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="py-20 md:py-28 bg-secondary scroll-mt-20">
        <div className="container-luxe">
          <SectionHeader
            eyebrow="Rooms & rates"
            title={`${hotel.name} rooms and nightly prices`}
            description="All rates are per room, per night. Tap “Book this room” to send us your dates on WhatsApp — we confirm within minutes."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotel.rooms.map((r) => (
              <RoomCard key={r.name} room={r} hotelName={hotel.name} />
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeader eyebrow="Facilities" title="What's included in every stay" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotel.amenities.map((a) => (
              <div key={a} className="bg-card border border-border p-5 flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-gold flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-onyx" />
                </div>
                <span className="text-sm">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-20 md:pb-28">
        <div className="container-luxe">
          <SectionHeader eyebrow="Gallery" title={`Inside ${hotel.name}`} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {hotel.gallery.map((src, i) => (
              <div key={i} className="overflow-hidden aspect-[4/3]">
                <img
                  src={src}
                  alt={hotel.slug === "house-5" ? `House 5 room ${i + 1}` : `${hotel.name} photo ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1200ms]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 md:pb-28">
        <div className="container-luxe">
          <SectionHeader eyebrow="Find us" title={`How to reach ${hotel.name}`} />
          <div className="aspect-[16/9] w-full overflow-hidden border border-border shadow-luxe">
            <iframe title={`Map of ${hotel.name}`} src={mapEmbed(hotel.mapQuery)} className="w-full h-full" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Other hotels + CTA */}
      <section className="py-20 md:py-28 bg-onyx text-white">
        <div className="container-luxe">
          <SectionHeader eyebrow="Also available" title="Our other properties nearby" light />
          <PropertyStrip activeSlug={hotel.slug} />
          <div className="mt-14 text-center max-w-2xl mx-auto">
            <h3 className="text-3xl md:text-4xl text-white mb-4">Book {hotel.name} today</h3>
            <p className="text-white/70 mb-8">
              Our reception answers 24 hours a day. Rooms from <span className="font-serif font-semibold text-white">{naira(priceFrom(hotel))}</span> per night, or ask us
              about {others.map((h) => h.name).join(" and ")}.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href={enquiryLink(hotel.name)} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> Book on WhatsApp
              </a>
              <a href={`tel:${SITE.phone}`} className="px-8 py-4 border border-gold text-gold text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
                <Phone className="w-4 h-4" /> Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
