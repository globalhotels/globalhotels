import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Award, Coffee, MapPin, Phone, ShieldCheck, Sparkles, Star, Trophy, Users, Utensils, Wifi } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HeroSlider } from "@/components/site/HeroSlider";
import { BookingForm } from "@/components/site/BookingForm";
import { SectionHeader } from "@/components/site/SectionHeader";
import { HotelCard } from "@/components/site/HotelCard";
import { HOTELS, SITE } from "@/lib/site";
import dining from "@/assets/dining.jpg";
import recreation from "@/assets/recreation.jpg";
import snooker1 from "@/assets/snooker-1.jpg.asset.json";
import snooker2 from "@/assets/snooker-2.jpg.asset.json";
import snooker3 from "@/assets/snooker-3.jpg.asset.json";
import peaceExterior from "@/assets/peace-exterior.jpg.asset.json";
import peaceRoom1 from "@/assets/peace-room-1.jpg.asset.json";
import peaceRoom2 from "@/assets/peace-room-2.jpg.asset.json";
import peaceRoom3 from "@/assets/peace-room-3.jpg.asset.json";
import peaceRoom4 from "@/assets/peace-room-4.jpg.asset.json";
import peaceRoom5 from "@/assets/peace-room-5.jpg.asset.json";
import peaceRoom6 from "@/assets/peace-room-6.jpg.asset.json";
import peaceBathroom from "@/assets/peace-bathroom.jpg.asset.json";
const hero3Url = peaceRoom3.url;
const hero2Url = peaceRoom1.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Global Hotels Nigeria — Comfort, Hospitality & Affordable Luxury" },
      { name: "description", content: "Three premium hotels — House 5, Mercy Haven, Peace Vil — in Ibara GRA, Abeokuta. Book your luxury stay today." },
      { property: "og:title", content: "Global Hotels Nigeria — Luxury Stays in Abeokuta" },
      { property: "og:description", content: "Premium hospitality in Ibara GRA, Abeokuta. Three distinguished hotels under one umbrella." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center text-white">
        <HeroSlider />
        <div className="container-luxe relative z-10 pt-32 pb-32 animate-fade-up">
          <div className="gold-divider mb-6">Ibara GRA · Abeokuta</div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Comfort, Hospitality & <span className="text-gold italic">Affordable Luxury</span> in the Heart of Abeokuta
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl">
            Experience three unique hotel brands in one premium destination within Ibara GRA, Abeokuta.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="px-8 py-4 bg-gradient-gold text-onyx text-sm font-medium tracking-[0.2em] uppercase shadow-gold hover:opacity-90 transition">
              Book Your Stay
            </Link>
            <a href="#hotels" className="px-8 py-4 border border-white/30 hover:border-gold hover:text-gold text-sm font-medium tracking-[0.2em] uppercase transition">
              Explore Our Hotels
            </a>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="bg-onyx -mt-20 relative z-20">
        <div className="container-luxe">
          <BookingForm />
        </div>
      </section>

      {/* About */}
      <section className="py-24 md:py-32">
        <div className="container-luxe grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src={hero3Url} alt="Peace Vil interior" loading="lazy" className="w-full aspect-[4/5] object-cover" />
            <img src={hero2Url} alt="Peace Vil suite" loading="lazy" className="hidden md:block absolute -bottom-10 -right-10 w-64 aspect-square object-cover border-8 border-background shadow-luxe" />
          </div>
          <div>
            <div className="gold-divider mb-5">About Global Hotels</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">Three hotels. One umbrella of warm Nigerian hospitality.</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Global Hotels Nigeria is a hospitality group combining comfort, convenience, affordability
              and deeply personalised service in the serene and secure neighbourhood of Ibara GRA, Abeokuta.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our three signature properties — House 5, Mercy Haven and Peace Vil — sit within less than
              100 metres of each other, offering different experiences to suit varying budgets, tastes and
              comfort preferences.
            </p>
            <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { n: "3", l: "Hotels" },
                { n: "100m", l: "Apart" },
                { n: "24/7", l: "Service" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-3xl md:text-4xl font-serif text-gold">{s.n}</div>
                  <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hotels */}
      <section id="hotels" className="py-24 md:py-32 bg-secondary">
        <div className="container-luxe">
          <SectionHeader eyebrow="Our Hotels" title="Choose your perfect stay" description="Three distinct addresses, all minutes apart in Ibara GRA." />
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {HOTELS.map((h) => <HotelCard key={h.slug} hotel={h} />)}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 md:py-32">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="gold-divider mb-5">Prime Location</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">A neighbourhood rich with culture & history</h2>
            <p className="text-muted-foreground mb-8">
              From the iconic Olumo Rock to world-class conference venues, the best of Abeokuta is on our doorstep.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                "Olusegun Obasanjo Presidential Library",
                "Conference Hotel",
                "Park Inn by Radisson Abeokuta",
                "Abeokuta Cultural Centre",
                "Olumo Rock",
                "Fela Kuti Museum",
                "Abeokuta Golf Club",
                "Alake Sports Centre",
                "MKO Abiola International Stadium",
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
              title="Map of Ibara GRA, Abeokuta"
              src="https://www.google.com/maps?q=Ibara+GRA+Abeokuta&output=embed"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="py-24 md:py-32 bg-onyx text-white">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-center">
          <img src={dining} alt="Signature plate" loading="lazy" className="w-full aspect-[5/4] object-cover" />
          <div>
            <div className="gold-divider mb-5">Dining Experience</div>
            <h2 className="text-3xl md:text-5xl text-white leading-tight mb-6">From jollof to fine continental</h2>
            <p className="text-white/70 mb-8 leading-relaxed">
              Our experienced chefs prepare freshly cooked Nigerian delicacies and continental favourites,
              served in a warm restaurant atmosphere with truly personalised attention.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-white/80">
              {["Nigerian Delicacies", "Continental Dishes", "Freshly Prepared", "Personalised Dining", "Experienced Chefs", "Warm Atmosphere"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Utensils className="w-4 h-4 text-gold" /> {x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Recreation */}
      <section className="py-24 md:py-32">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="gold-divider mb-5">Recreation & Entertainment</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">Play, unwind, repeat</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              From snooker lounges to nearby tennis and basketball courts, there's always something to do
              between meetings and tours.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["Snooker", "Indoor Games", "Tennis", "Basketball", "Squash", "Leisure Walks"].map((x) => (
                <div key={x} className="border border-border p-4 text-sm text-center hover:border-gold hover:text-gold transition">{x}</div>
              ))}
            </div>
          </div>
          <div className="order-first lg:order-last grid grid-cols-2 gap-3">
            <img src={snooker1.url} alt="Snooker lounge with bar and pool table" loading="lazy" className="col-span-2 w-full aspect-[16/10] object-cover" />
            <img src={snooker2.url} alt="Pool table and bar area" loading="lazy" className="w-full aspect-square object-cover" />
            <img src={snooker3.url} alt="Snooker table close-up" loading="lazy" className="w-full aspect-square object-cover" />
          </div>
        </div>
      </section>

      {/* Tours & Shuttle */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container-luxe">
          <SectionHeader eyebrow="Group Tours & Shuttle" title="We move you, beautifully" description="Reliable group transportation for conferences, tours, and special events." />
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { i: Users, t: "Group Transport" },
              { i: Trophy, t: "Conference Travel" },
              { i: MapPin, t: "Tourist Excursions" },
              { i: Sparkles, t: "Event Shuttles" },
            ].map(({ i: Icon, t }) => (
              <div key={t} className="bg-card border border-border p-8 text-center hover-lift">
                <div className="w-14 h-14 mx-auto bg-gradient-gold flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-onyx" />
                </div>
                <h3 className="text-lg">{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-24 md:py-32">
        <div className="container-luxe">
          <SectionHeader eyebrow="Why Choose Us" title="Designed for memorable stays" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { i: MapPin, t: "Prime Location", d: "Serene Ibara GRA, Abeokuta — close to everything that matters." },
              { i: Award, t: "Flexible Rates", d: "Affordable rooms across three brands to fit every budget." },
              { i: ShieldCheck, t: "Safe & Serene", d: "A secure, peaceful environment for rest and work." },
              { i: Wifi, t: "Free High-Speed Wi-Fi", d: "Stay connected effortlessly across all our properties." },
              { i: Coffee, t: "Complimentary Breakfast", d: "Wake up to a warm Nigerian breakfast at select hotels." },
              { i: Sparkles, t: "Warm Hospitality", d: "24-hour personalised guest care from arrival to checkout." },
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

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-onyx text-white">
        <div className="container-luxe">
          <SectionHeader eyebrow="Guest Reviews" title="Loved by travellers" light />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "Adaeze O.", c: "Felt at home from the moment I arrived. Breakfast at Peace Vil is a dream.", s: "Lagos" },
              { n: "Tunde A.", c: "Mercy Haven offered the perfect setting for our conference. Impeccable service.", s: "Abuja" },
              { n: "Sade B.", c: "Stylish, quiet, and very affordable. House 5 is my new go-to in Abeokuta.", s: "Ibadan" },
            ].map((r) => (
              <div key={r.n} className="bg-onyx-soft border border-white/10 p-8">
                <div className="flex gap-1 text-gold mb-4">{Array.from({length:5}).map((_,i)=><Star key={i} className="w-4 h-4 fill-gold" />)}</div>
                <p className="text-white/85 leading-relaxed mb-6">"{r.c}"</p>
                <div className="text-sm">
                  <div className="text-white">{r.n}</div>
                  <div className="text-white/50 text-xs tracking-[0.2em] uppercase">{r.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 md:py-32">
        <div className="container-luxe">
          <SectionHeader eyebrow="Gallery" title="A glimpse of our world" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[peaceExterior.url, peaceRoom1.url, peaceRoom3.url, peaceRoom5.url, peaceRoom6.url, peaceRoom2.url, peaceRoom4.url, peaceBathroom.url].map((src, i) => (
              <div key={i} className={`overflow-hidden ${i % 5 === 0 ? "row-span-2 aspect-[1/2]" : "aspect-square"}`}>
                <img src={src} alt="" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[1200ms]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-gradient-dark text-white text-center">
        <div className="container-luxe max-w-2xl mx-auto">
          <div className="gold-divider mb-6 justify-center">Reservations</div>
          <h2 className="text-4xl md:text-6xl text-white leading-tight mb-6">Book Your Stay Today</h2>
          <p className="text-white/70 mb-10">
            Experience comfort, convenience and true hospitality with Global Hotels Nigeria. Our dedicated
            team is always available to make your stay memorable.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${SITE.phone}`} className="px-8 py-4 bg-gradient-gold text-onyx text-sm font-medium tracking-[0.2em] uppercase flex items-center gap-2">
              <Phone className="w-4 h-4" /> Call {SITE.phoneDisplay}
            </a>
            <Link to="/contact" className="px-8 py-4 border border-gold text-gold text-sm font-medium tracking-[0.2em] uppercase">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
