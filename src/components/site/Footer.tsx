import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { SITE, HOTELS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-onyx text-white/70 pt-20 pb-8">
      <div className="container-luxe grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-9 h-9 rounded-sm bg-gradient-gold flex items-center justify-center font-serif text-onyx text-xl font-semibold">
              G
            </div>
            <div className="leading-tight">
              <div className="font-serif text-white text-lg">Global Hotels</div>
              <div className="text-[10px] text-gold tracking-[0.25em] uppercase">Nigeria</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed">
            Three distinguished hotels under one umbrella — comfort, hospitality and
            affordable luxury in Ibara GRA, Abeokuta.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition"
                aria-label="Social link"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm tracking-[0.25em] uppercase mb-5 font-sans">Our Hotels</h4>
          <ul className="space-y-3 text-sm">
            {HOTELS.map((h) => (
              <li key={h.slug}>
                <Link to="/hotels/$slug" params={{ slug: h.slug }} className="hover:text-gold transition">
                  {h.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm tracking-[0.25em] uppercase mb-5 font-sans">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-gold transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition">Book a Stay</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm tracking-[0.25em] uppercase mb-5 font-sans">Reach Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" /> {SITE.location}</li>
            <li className="flex gap-3"><Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <a href={`tel:${SITE.phone}`} className="hover:text-gold">{SITE.phoneDisplay}</a>
            </li>
            <li className="flex gap-3"><Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold">{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-luxe mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/50">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Crafted with care in Abeokuta, Ogun State.</p>
      </div>
    </footer>
  );
}