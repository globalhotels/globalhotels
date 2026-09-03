import { Link } from "react-router-dom";
import { HOTELS, naira, priceFrom } from "@/lib/site";

export function PropertyStrip({ activeSlug }: { activeSlug?: string }) {
  return (
    <div className="grid sm:grid-cols-3 gap-3">
      {HOTELS.map((h) => {
        const active = h.slug === activeSlug;
        return (
          <Link
            key={h.slug}
            to={`/hotels/${h.slug}`}
            className={`group px-5 py-4 border transition text-left ${
              active
                ? "border-gold bg-gradient-gold text-onyx"
                : "border-white/15 text-white hover:border-gold hover:text-gold"
            }`}
          >
            <div className="text-[10px] tracking-[0.25em] uppercase opacity-70">{h.badge}</div>
            <div className="font-serif text-xl mt-1">{h.name}</div>
            <div className="text-xs mt-1 font-medium">From <span className="font-serif text-base font-semibold">{naira(priceFrom(h))}</span> / night</div>
          </Link>
        );
      })}
    </div>
  );
}
