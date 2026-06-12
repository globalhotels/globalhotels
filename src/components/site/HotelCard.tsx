import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import type { Hotel } from "@/lib/site";
import house5Exterior from "@/assets/house5-exterior.jpg.asset.json";
import mercyExterior from "@/assets/mercy-exterior.jpg.asset.json";
import peaceExterior from "@/assets/peace-exterior.jpg.asset.json";

const IMAGES: Record<string, string> = {
  "house-5": house5Exterior.url,
  "mercy-haven": mercyExterior.url,
  "peace-vil": peaceExterior.url,
};

export function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <article className="group bg-card border border-border hover-lift overflow-hidden flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={IMAGES[hotel.slug]}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-onyx/80 backdrop-blur text-gold text-[10px] tracking-[0.25em] uppercase">
          From ₦{hotel.priceFrom.toLocaleString()}
        </div>
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <h3 className="text-2xl md:text-3xl mb-2">{hotel.name}</h3>
        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">{hotel.tagline}</p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">{hotel.description}</p>
        <ul className="grid grid-cols-2 gap-2 mb-8 text-xs text-muted-foreground">
          {hotel.amenities.slice(0, 4).map((a) => (
            <li key={a} className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-gold shrink-0" /> {a}
            </li>
          ))}
        </ul>
        <div className="flex gap-3 mt-auto">
          <Link
            to="/hotels/$slug"
            params={{ slug: hotel.slug }}
            className="flex-1 px-4 py-3 border border-foreground/15 hover:border-gold hover:text-gold text-sm tracking-wide text-center transition flex items-center justify-center gap-1"
          >
            View Hotel <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="flex-1 px-4 py-3 bg-gradient-gold text-onyx text-sm font-medium tracking-wide text-center hover:opacity-90 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}