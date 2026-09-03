import { Link } from "react-router-dom";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { naira, priceFrom, type Hotel } from "@/lib/site";

export function HotelCard({ hotel, featured }: { hotel: Hotel; featured?: boolean }) {
  return (
    <article
      className={`group bg-card border overflow-hidden flex flex-col hover-lift ${
        featured ? "border-gold shadow-luxe lg:col-span-2 lg:flex-row" : "border-border"
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "lg:w-1/2 aspect-[4/3] lg:aspect-auto" : "aspect-[4/3]"}`}>
        <img
          src={hotel.cover}
          alt={`${hotel.name}, Abeokuta`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-gold text-onyx text-[10px] font-semibold tracking-[0.2em] uppercase">
          {hotel.badge}
        </div>
        <div className="absolute bottom-4 left-4 px-4 py-2 bg-white text-onyx text-sm shadow-luxe border-l-4 border-gold">
          <span className="text-onyx/60 text-xs">From</span>{" "}
          <span className="font-serif text-xl font-semibold text-onyx">{naira(priceFrom(hotel))}</span>{" "}
          <span className="text-onyx/60 text-xs">/ night</span>
        </div>
      </div>
      <div className={`p-6 md:p-8 flex flex-col flex-1 ${featured ? "lg:justify-center" : ""}`}>
        <h3 className="text-2xl md:text-3xl mb-2">{hotel.name}</h3>
        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">{hotel.tagline}</p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5">{hotel.description}</p>
        <p className="flex items-start gap-2 text-xs text-muted-foreground mb-6">
          <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" /> {hotel.address}
        </p>
        <ul className="grid grid-cols-2 gap-2 mb-7 text-xs text-muted-foreground">
          {hotel.amenities.slice(0, 4).map((a) => (
            <li key={a} className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-gold shrink-0" /> {a}
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-3 mt-auto">
          <Link
            to={`/hotels/${hotel.slug}`}
            className="flex-1 px-4 py-3.5 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase text-center flex items-center justify-center gap-1.5 hover:opacity-90 transition"
          >
            View rooms & rates <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to={`/hotels/${hotel.slug}#rooms`}
            className="flex-1 px-4 py-3.5 border border-foreground/20 hover:border-gold hover:text-gold text-xs font-semibold tracking-[0.2em] uppercase text-center transition"
          >
            Book now
          </Link>
        </div>
      </div>
    </article>
  );
}
