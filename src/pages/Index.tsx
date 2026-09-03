import { Link } from "react-router-dom";
import {
  Award, BedDouble, Car, Coffee, MapPin, MessageCircle, Phone, ShieldCheck,
  Sparkles, Star, Utensils, Wifi, Zap,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HeroSlider } from "@/components/site/HeroSlider";
import { BookingForm } from "@/components/site/BookingForm";
import { SectionHeader } from "@/components/site/SectionHeader";
import { HotelCard } from "@/components/site/HotelCard";
import { PropertyStrip } from "@/components/site/PropertyStrip";
import { RoomCard } from "@/components/site/RoomCard";
import { HOTELS, SITE, enquiryLink, mapEmbed, naira, priceFrom } from "@/lib/site";
import snooker1 from "@/assets/snooker-1.jpg";
import snooker2 from "@/assets/snooker-2.jpg";
import snooker3 from "@/assets/snooker-3.jpg";

const [peace, house5, mercy] = HOTELS;
const FEATURED_ROOMS = [
  { room: peace.rooms[2], hotelName: peace.name },
  { room: house5.rooms[1], hotelName: house5.name },
  { room: mercy.rooms[3] ?? mercy.rooms[0], hotelName: mercy.name },
];
const HERO_SLIDES = [peace.gallery[0], peace.gallery[2], peace.gallery[1], peace.gallery[7]];

export default function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-[100svh] flex items-center text-white">
        <HeroSlider slides={HERO_SLIDES} />
        <div className="container-luxe relative z-10 pt-32 pb-28 animate-fade-up">
          <div className="gold-divider mb-6">Ibara GRA · Abeokuta · Ogun State</div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Comfortable Hotel Rooms in Abeokuta from{" "}
            <span className="relative inline-block text-onyx px-3 py-1 bg-white shadow-luxe font-serif font-semibold not-italic">
              {naira(priceFrom(house5))}
            </span>{" "}
            a Night
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl">
            Three well-kept hotels in one secure, serene neighbourhood — Peace Villa, House 5 and
            Mercy Haven. Air conditioning, hot water, fast Wi-Fi and 24-hour service, always.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/rooms"
              className="px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase shadow-gold hover:opacity-90 transition"
            >
              Book your stay
            </Link>
            <a
              href={enquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/40 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase transition flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="px-8 py-4 border border-white/40 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase transition flex items-center gap-2"
            >
              <Phone className="w-4 h-4" /> {SITE.phoneDisplay}
            </a>
          </div>
          <div className="mt-12 max-w-3xl">
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/60 mb-3">Choose your hotel</p>
            <PropertyStrip />
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="bg-onyx relative z-20 pb-16 md:pb-20">
        <div className="container-luxe -mt-10">
          <BookingForm defaultHotel={peace.slug} />
        </div>
      </section>

      {/* Trust bar */}
      <section className="py-10 border-b border-border">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { i: BedDouble, t: "11 room types", d: "From ₦20,500 to ₦50,000" },
            { i: Zap, t: "24-hour power", d: "Backup generator on site" },
            { i: Wifi, t: "Fast free Wi-Fi", d: "Work-ready in every room" },
            { i: Car, t: "Secure parking", d: "Gated, watched compounds" },
          ].map(({ i: Icon, t, d }) => (
            <div key={t}>
              <Icon className="w-6 h-6 text-gold mx-auto mb-3" />
              <div className="text-sm font-medium">{t}</div>
              <div className="text-xs text-muted-foreground mt-1">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Hotels */}
      <section id="hotels" className="py-20 md:py-28 bg-secondary">
        <div className="container-luxe">
          <SectionHeader
            eyebrow="Our three hotels"
            title="Pick the property that suits your trip"
            description="All three sit within Abeokuta's quiet Ibara area, so you can choose purely on comfort and budget."
          />
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
            <HotelCard hotel={peace} featured />
            <HotelCard hotel={house5} />
            <HotelCard hotel={mercy} />
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/rooms"
              className="inline-block px-8 py-4 border border-foreground/25 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase transition"
            >
              Compare all rooms & rates
            </Link>
          </div>
        </div>
      </section>

      {/* Guest favourites */}
      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeader
            eyebrow="Guest favourites"
            title="Our most-booked rooms this season"
            description="Real photos, real rates — tap any room to send us the booking straight away on WhatsApp."
          />
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {FEATURED_ROOMS.map(({ room, hotelName }) => (
              <RoomCard key={`${hotelName}-${room.name}`} room={room} hotelName={hotelName} />
            ))}
          </div>
        </div>
      </section>

      {/* Flagship spotlight */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container-luxe grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="grid grid-cols-2 gap-3">
            <img src={peace.gallery[0]} alt="Peace Villa exterior in Ibara Housing Estate, Abeokuta" loading="lazy" className="col-span-2 w-full aspect-[16/10] object-cover shadow-luxe" />
            <img src={peace.gallery[1]} alt="Peace Villa guest room" loading="lazy" className="w-full aspect-square object-cover" />
            <img src={peace.gallery[3]} alt="Peace Villa suite interior" loading="lazy" className="w-full aspect-square object-cover" />
          </div>
          <div>
            <div className="gold-divider mb-5">Our flagship</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">Peace Villa — the address our guests keep returning to</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {peace.tagline} — spacious rooms, included breakfast,
              generous parking and a calm, tree-lined street minutes from Abeokuta's business district.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-9">
              {[
                { k: `${peace.rooms.length}`, v: "Room types" },
                { k: <span className="font-serif font-semibold">{naira(priceFrom(peace))}</span>, v: "From, per night" },
                { k: "24/7", v: "Front desk" },
              ].map(({ k, v }) => (
                <div key={v} className="border-l-2 border-gold pl-4">
                  <div className="font-serif text-2xl md:text-3xl">{k}</div>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">{v}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to={`/hotels/${peace.slug}`} className="px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase shadow-gold hover:opacity-90 transition">
                Explore Peace Villa
              </Link>
              <a href={enquiryLink(peace.name)} target="_blank" rel="noopener noreferrer" className="px-8 py-4 border border-foreground/25 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase transition flex items-center gap-2">
                <MessageCircle className="w-4 h-4" /> Book Peace Villa
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Why stay */}
      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeader eyebrow="Why stay with us" title="Small enough to care, established enough to trust" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { i: MapPin, t: "Genuinely quiet location", d: "Ibara GRA is one of Abeokuta's most secure residential areas — restful nights, easy movement." },
              { i: Award, t: "Honest, clear pricing", d: "Published nightly rates with no hidden charges. What you see is what you pay." },
              { i: ShieldCheck, t: "Safe & well kept", d: "Gated compounds, night security, and rooms inspected before every arrival." },
              { i: Coffee, t: "Breakfast at Peace Villa", d: "Start the day with a warm Nigerian or continental breakfast, included in your rate." },
              { i: Sparkles, t: "Service that remembers you", d: "A small, permanent team — most of our guests book directly with us the second time." },
              { i: Utensils, t: "Food on request", d: "Freshly prepared Nigerian and continental meals served to your room or in the lounge." },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="p-7 border border-border bg-card hover-lift">
                <Icon className="w-7 h-7 text-gold mb-5" />
                <h3 className="text-xl mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 md:py-28 bg-onyx text-white">
        <div className="container-luxe grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="gold-divider mb-5">Facilities & recreation</div>
            <h2 className="text-3xl md:text-5xl text-white leading-tight mb-6">Snooker, dining and space to unwind</h2>
            <p className="text-white/70 mb-8 leading-relaxed">
              Our lounge and snooker bar is open to guests every evening. Our kitchen prepares freshly
              cooked Nigerian delicacies and continental favourites, and we arrange group transport for
              conferences, excursions and events across Ogun State.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["Snooker & bar", "Indoor games", "Restaurant service", "Room service", "Group shuttle", "Event transport", "Laundry", "Airport pick-up", "Conference support"].map((x) => (
                <div key={x} className="border border-white/15 p-4 text-sm text-center hover:border-gold hover:text-gold transition">
                  {x}
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src={snooker1} alt="Snooker lounge and bar at Global Hotels" loading="lazy" className="col-span-2 w-full aspect-[16/10] object-cover" />
            <img src={snooker2} alt="Pool table and bar seating" loading="lazy" className="w-full aspect-square object-cover" />
            <img src={snooker3} alt="Snooker table close up" loading="lazy" className="w-full aspect-square object-cover" />
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 md:py-28">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="gold-divider mb-5">Location</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">Minutes from everything worth seeing in Abeokuta</h2>
            <p className="text-muted-foreground mb-8">
              {SITE.location}. From Olumo Rock to the Presidential Library and the MKO Abiola Stadium,
              the city's landmarks and conference venues are a short drive away.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                "Olusegun Obasanjo Presidential Library",
                "Olumo Rock",
                "Fela Kuti Museum (Kalakuta)",
                "Abeokuta Cultural Centre",
                "MKO Abiola International Stadium",
                "Abeokuta Golf Club",
                "Alake Sports Centre",
                "Abeokuta Train Station",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-[4/3] w-full overflow-hidden border border-border shadow-luxe">
            <iframe
              title="Map of Global Hotels Essential Services, Ibara GRA, Abeokuta"
              src={mapEmbed("Ibara Housing Estate, Abeokuta, Ogun State")}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container-luxe">
          <SectionHeader eyebrow="Guest reviews" title="What our guests tell us" />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "Adaeze O.", c: "Felt at home from the moment I arrived. Breakfast at Peace Villa is a dream and the room was spotless.", s: "Lagos" },
              { n: "Tunde A.", c: "Mercy Haven was the perfect base for our conference — quiet, secure, and the staff handled every request quickly.", s: "Abuja" },
              { n: "Sade B.", c: "Stylish, calm and very affordable. House 5 is my go-to whenever work brings me to Abeokuta.", s: "Ibadan" },
            ].map((r) => (
              <div key={r.n} className="bg-card border border-border p-8">
                <div className="flex gap-1 text-gold mb-4">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-4 h-4 fill-gold" />)}
                </div>
                <p className="leading-relaxed mb-6">"{r.c}"</p>
                <div className="text-sm">
                  <div>{r.n}</div>
                  <div className="text-muted-foreground text-xs tracking-[0.2em] uppercase">{r.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-gradient-dark text-white text-center">
        <div className="container-luxe max-w-2xl mx-auto">
          <div className="gold-divider mb-6 justify-center">Reservations</div>
          <h2 className="text-4xl md:text-6xl text-white leading-tight mb-6">Ready to book?</h2>
          <p className="text-white/75 mb-10">
            Send us your dates on WhatsApp or call the front desk — we answer 24 hours a day and confirm
            your room straight away.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={enquiryLink()} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
              <MessageCircle className="w-4 h-4" /> Book on WhatsApp
            </a>
            <a href={`tel:${SITE.phone}`} className="px-8 py-4 border border-gold text-gold text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
