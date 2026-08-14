import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import logoAsset from "@/assets/logo.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/hotels/peace-villa", label: "Peace Villa" },
  { to: "/hotels/house-5", label: "House 5" },
  { to: "/hotels/mercy-haven", label: "Mercy Haven" },
  { to: "/rooms", label: "Rooms & Rates" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open ? "bg-onyx/95 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex items-center justify-between h-18 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logoAsset} alt={SITE.name} className="w-10 h-10 object-contain" />
          <div className="leading-tight">
            <div className="font-serif text-white text-lg tracking-wide">Global Hotels</div>
            <div className="text-[9px] text-gold tracking-[0.22em] uppercase">Essential Services</div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-7">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-sm hover:text-gold transition-colors tracking-wide ${isActive ? "text-gold" : "text-white/80"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href={`tel:${SITE.phone}`} className="flex items-center gap-2 text-sm text-white/80 hover:text-gold transition">
            <Phone className="w-4 h-4" />
            {SITE.phoneDisplay}
          </a>
          <Link
            to="/rooms"
            className="px-5 py-2.5 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.15em] uppercase hover:opacity-90 transition shadow-gold"
          >
            Book Now
          </Link>
        </div>

        <button className="xl:hidden text-white p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden bg-onyx border-t border-white/5 animate-fade-in max-h-[80vh] overflow-y-auto">
          <nav className="container-luxe py-6 flex flex-col gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `py-3 hover:text-gold border-b border-white/5 ${isActive ? "text-gold" : "text-white/90"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/rooms"
              className="mt-4 px-5 py-3.5 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase text-center"
            >
              Book Now
            </Link>
            <a
              href={`tel:${SITE.phone}`}
              className="mt-2 px-5 py-3.5 border border-gold text-gold text-xs font-semibold tracking-[0.2em] uppercase text-center"
            >
              Call {SITE.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
