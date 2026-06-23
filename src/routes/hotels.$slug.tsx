import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check, MapPin, Phone, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookingForm } from "@/components/site/BookingForm";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Link } from "@tanstack/react-router";
import { HOTELS, SITE } from "@/lib/site";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import house5Exterior from "@/assets/house5-exterior.jpg.asset.json";
import house5Driveway from "@/assets/house5-driveway.jpg.asset.json";
import house5Driveway2 from "@/assets/house5-driveway-2.jpg.asset.json";
import house5Room1 from "@/assets/house5-room-1.jpg.asset.json";
import house5Room2 from "@/assets/house5-room-2.jpg.asset.json";
import house5Lounge from "@/assets/house5-lounge.jpg.asset.json";
import mercyExterior from "@/assets/mercy-exterior.jpg.asset.json";
import mercyRoom1 from "@/assets/mercy-room-1.jpg.asset.json";
import mercyRoom2 from "@/assets/mercy-room-2.jpg.asset.json";
import mercyRoom3 from "@/assets/mercy-room-3.jpg.asset.json";
import mercyHallway from "@/assets/mercy-hallway.jpg.asset.json";
import mercyDriveway from "@/assets/mercy-driveway.jpg.asset.json";
import peaceExterior from "@/assets/peace-exterior.jpg.asset.json";
import peaceRoom1 from "@/assets/peace-room-1.jpg.asset.json";
import peaceRoom2 from "@/assets/peace-room-2.jpg.asset.json";
import peaceRoom3 from "@/assets/peace-room-3.jpg.asset.json";
import peaceRoom4 from "@/assets/peace-room-4.jpg.asset.json";
import peaceRoom5 from "@/assets/peace-room-5.jpg.asset.json";
import peaceRoom6 from "@/assets/peace-room-6.jpg.asset.json";
import peaceBathroom from "@/assets/peace-bathroom.jpg.asset.json";

const IMAGES: Record<string, string> = {
  "house-5": house5Room1.url,
  "mercy-haven": mercyExterior.url,
  "peace-vil": peaceExterior.url,
};

const GALLERIES: Record<string, string[]> = {
  "peace-vil": [peaceRoom1.url, peaceRoom3.url, peaceRoom5.url, peaceRoom6.url, peaceRoom2.url, peaceRoom4.url, peaceBathroom.url, peaceExterior.url],
  "house-5": [house5Room1.url, house5Room2.url, house5Lounge.url, house5Driveway.url, house5Driveway2.url, house5Exterior.url],
  "mercy-haven": [mercyRoom1.url, mercyRoom2.url, mercyRoom3.url, mercyExterior.url, mercyHallway.url, mercyDriveway.url],
};

type Room = { name: string; from: number; beds: string; desc: string; image: string };

const ROOMS_BY_HOTEL: Record<string, Room[]> = {
  "peace-vil": [
    { name: "Economy Single", from: 25000, beds: "1 Single", desc: "Comfortable single room ideal for solo travellers.", image: peaceRoom1.url },
    { name: "Standard Double", from: 30000, beds: "1 Double", desc: "Well-appointed double room with all essentials.", image: peaceRoom2.url },
    { name: "Deluxe Double", from: 35000, beds: "1 Double", desc: "Spacious deluxe double with elevated finishes.", image: peaceRoom3.url },
    { name: "Kings Studio", from: 50000, beds: "1 King", desc: "Premium studio with king bed and lounge area.", image: peaceRoom5.url },
  ],
  "house-5": [
    { name: "Classic Single", from: 20000, beds: "1 Single", desc: "Cozy classic room with everything you need.", image: house5Room1.url },
    { name: "Standard Room", from: 23500, beds: "1 Queen", desc: "Modern standard room with premium comforts.", image: house5Room2.url },
    { name: "Executive", from: 28500, beds: "1 King", desc: "Executive room with lounge access and extra space.", image: house5Lounge.url },
  ],
  "mercy-haven": [
    { name: "Single", from: 19000, beds: "1 Single", desc: "Warm, welcoming single room.", image: mercyRoom1.url },
    { name: "Standard", from: 20000, beds: "1 Queen", desc: "Refined standard room with thoughtful touches.", image: mercyRoom2.url },
    { name: "Deluxe", from: 22000, beds: "1 Queen", desc: "Deluxe room with elegant finishes.", image: mercyRoom3.url },
    { name: "Executive", from: 22000, beds: "1 King", desc: "Spacious executive room for an elevated stay.", image: mercyHallway.url },
  ],
};

const DEFAULT_ROOMS: Room[] = [
  { name: "Standard Room", from: 35000, beds: "1 Queen", desc: "Cozy modern room with all essential comforts.", image: g1 },
  { name: "Deluxe Room", from: 55000, beds: "1 King", desc: "Spacious room with premium linens and city view.", image: g2 },
  { name: "Executive Suite", from: 95000, beds: "1 King + Lounge", desc: "Suite with separate lounge and bathtub.", image: g3 },
];

export const Route = createFileRoute("/hotels/$slug")({
  loader: ({ params }) => {
    const hotel = HOTELS.find((h) => h.slug === params.slug);
    if (!hotel) throw notFound();
    return { hotel };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.hotel.name} — Global Hotels Nigeria` },
          { name: "description", content: loaderData.hotel.description },
          { property: "og:title", content: `${loaderData.hotel.name} — Global Hotels Nigeria` },
          { property: "og:description", content: loaderData.hotel.description },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <SiteLayout>
      <div className="container-luxe py-40 text-center">
        <h1 className="text-4xl mb-4">Hotel not found</h1>
        <Link to="/" className="text-gold underline">Back home</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error }) => (
    <SiteLayout>
      <div className="container-luxe py-40 text-center">
        <h1 className="text-3xl mb-4">Something went wrong</h1>
        <p className="text-muted-foreground">{error.message}</p>
      </div>
    </SiteLayout>
  ),
  component: HotelPage,
});

function HotelPage() {
  const { hotel } = Route.useLoaderData();
  return (
    <SiteLayout>
      <section className="relative h-[70vh] min-h-[520px] flex items-end pb-16 md:pb-24">
        <div className="absolute inset-0">
          <img src={IMAGES[hotel.slug]} alt={hotel.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-onyx/60" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="container-luxe relative z-10 text-white animate-fade-up">
          <div className="gold-divider mb-5">Global Hotels Nigeria</div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl max-w-3xl">{hotel.name}</h1>
          <p className="mt-4 text-lg md:text-xl text-white/80 max-w-xl">{hotel.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/70">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gold" /> {hotel.address ?? SITE.location}</span>
            <span className="flex items-center gap-2"><Star className="w-4 h-4 text-gold" /> Guest favourite</span>
          </div>
        </div>
      </section>

      <section className="bg-onyx -mt-16 md:-mt-20 relative z-20">
        <div className="container-luxe"><BookingForm defaultHotel={hotel.slug} /></div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="gold-divider mb-5">Overview</div>
            <h2 className="text-3xl md:text-5xl leading-tight mb-6">A stay designed around you</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">{hotel.description}</p>
            <p className="text-muted-foreground leading-relaxed">
              Located in serene Ibara GRA, {hotel.name} sits within walking distance of our sister hotels
              and Abeokuta's most iconic attractions.
            </p>
            {hotel.address && (
              <div className="mt-6 flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-gold mt-1 shrink-0" />
                <p className="text-sm text-muted-foreground leading-relaxed">{hotel.address}</p>
              </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {(GALLERIES[hotel.slug] ?? [g1, g2, g3, g4]).slice(0, 4).map((img, i) => (
              <img key={i} src={img} alt="" loading="lazy" className={`w-full h-48 md:h-56 object-cover ${i % 2 === 0 ? "translate-y-6" : ""}`} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-secondary">
        <div className="container-luxe">
          <SectionHeader eyebrow="Amenities" title="Every comfort, considered" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hotel.amenities.map((a: string) => (
              <div key={a} className="bg-card border border-border p-5 flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-gold flex items-center justify-center"><Check className="w-4 h-4 text-onyx" /></div>
                <span className="text-sm">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe">
          <SectionHeader eyebrow="Rooms & Rates" title="Choose your perfect room" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(ROOMS_BY_HOTEL[hotel.slug] ?? DEFAULT_ROOMS).map((r) => (
              <div key={r.name} className="bg-card border border-border overflow-hidden hover-lift flex flex-col">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={r.image} alt={r.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-xl mb-2">{r.name}</h3>
                  <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">{r.beds}</p>
                  <p className="text-sm text-muted-foreground mb-6">{r.desc}</p>
                  <div className="flex items-baseline justify-between border-t border-border pt-4 mt-auto">
                    <div>
                      <div className="text-xs text-muted-foreground">From</div>
                      <div className="text-2xl font-serif">₦{r.from.toLocaleString()}</div>
                    </div>
                    <Link to="/contact" className="text-sm text-gold border-b border-gold pb-0.5 hover:opacity-80">Reserve</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-onyx text-white">
        <div className="container-luxe text-center max-w-2xl mx-auto">
          <div className="gold-divider mb-5 justify-center">Reservations</div>
          <h2 className="text-3xl md:text-5xl text-white mb-5">Speak with our concierge</h2>
          <p className="text-white/70 mb-8">Our team is available 24/7 to plan your stay at {hotel.name}.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`tel:${SITE.phone}`} className="px-6 py-4 bg-gradient-gold text-onyx text-sm font-medium tracking-[0.2em] uppercase flex items-center gap-2">
              <Phone className="w-4 h-4" /> {SITE.phoneDisplay}
            </a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="px-6 py-4 border border-gold text-gold text-sm font-medium tracking-[0.2em] uppercase">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}