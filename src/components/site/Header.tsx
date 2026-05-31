import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/hotels/house-5", label: "House 5" },
  { to: "/hotels/mercy-haven", label: "Mercy Haven" },
  { to: "/hotels/peace-vil", label: "Peace Vil" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-onyx/95 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-luxe flex items-center justify-between h-18 py-4">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <div className="w-9 h-9 rounded-sm bg-gradient-gold flex items-center justify-center font-serif text-onyx text-xl font-semibold">
            G
          </div>
          <div className="leading-tight">
            <div className="font-serif text-white text-lg tracking-wide">Global Hotels</div>
            <div className="text-[10px] text-gold tracking-[0.25em] uppercase">Nigeria</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-white/80 hover:text-gold transition-colors tracking-wide"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${SITE.phone}`}
            className="flex items-center gap-2 text-sm text-white/80 hover:text-gold transition"
          >
            <Phone className="w-4 h-4" />
            {SITE.phoneDisplay}
          </a>
          <Link
            to="/contact"
            className="px-5 py-2.5 bg-gradient-gold text-onyx text-sm font-medium tracking-wide hover:opacity-90 transition shadow-gold"
          >
            Book Now
          </Link>
        </div>

        <button
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-onyx border-t border-white/5 animate-fade-in">
          <nav className="container-luxe py-6 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-3 text-white/90 hover:text-gold border-b border-white/5"
                activeProps={{ className: "text-gold" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 px-5 py-3 bg-gradient-gold text-onyx text-sm font-medium tracking-wide text-center"
            >
              Book Now
            </Link>
            <a
              href={`tel:${SITE.phone}`}
              className="mt-2 px-5 py-3 border border-gold text-gold text-sm font-medium tracking-wide text-center"
            >
              {SITE.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}