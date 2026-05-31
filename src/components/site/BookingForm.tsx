import { useState } from "react";
import { Calendar, Users, BedDouble, Building2 } from "lucide-react";
import { HOTELS, SITE } from "@/lib/site";

export function BookingForm({ defaultHotel }: { defaultHotel?: string }) {
  const [hotel, setHotel] = useState(defaultHotel ?? HOTELS[0].slug);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [room, setRoom] = useState("Deluxe");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const h = HOTELS.find((x) => x.slug === hotel)?.name ?? hotel;
    const msg = `Hello, I'd like to book a stay at ${h}.%0A• Check-in: ${checkIn || "—"}%0A• Check-out: ${checkOut || "—"}%0A• Guests: ${guests}%0A• Room: ${room}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank");
  };

  const inputBase =
    "w-full bg-transparent border-0 border-b border-white/15 text-white placeholder:text-white/40 focus:outline-none focus:border-gold pb-2 pt-1 text-sm";

  return (
    <form
      onSubmit={submit}
      className="bg-onyx-soft/90 backdrop-blur-md border border-white/10 p-6 md:p-8 shadow-luxe"
    >
      <div className="grid gap-6 md:grid-cols-5">
        <Field icon={<Building2 className="w-4 h-4" />} label="Hotel">
          <select className={inputBase} value={hotel} onChange={(e) => setHotel(e.target.value)}>
            {HOTELS.map((h) => (
              <option key={h.slug} value={h.slug} className="bg-onyx">
                {h.name}
              </option>
            ))}
          </select>
        </Field>
        <Field icon={<Calendar className="w-4 h-4" />} label="Check-in">
          <input type="date" className={inputBase} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        </Field>
        <Field icon={<Calendar className="w-4 h-4" />} label="Check-out">
          <input type="date" className={inputBase} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        </Field>
        <Field icon={<Users className="w-4 h-4" />} label="Guests">
          <select className={inputBase} value={guests} onChange={(e) => setGuests(e.target.value)}>
            {["1", "2", "3", "4", "5+"].map((n) => (
              <option key={n} value={n} className="bg-onyx">{n}</option>
            ))}
          </select>
        </Field>
        <Field icon={<BedDouble className="w-4 h-4" />} label="Room">
          <select className={inputBase} value={room} onChange={(e) => setRoom(e.target.value)}>
            {["Standard", "Deluxe", "Executive Suite", "Family"].map((n) => (
              <option key={n} value={n} className="bg-onyx">{n}</option>
            ))}
          </select>
        </Field>
      </div>
      <button
        type="submit"
        className="mt-8 w-full md:w-auto md:px-12 py-4 bg-gradient-gold text-onyx text-sm font-medium tracking-[0.2em] uppercase hover:opacity-90 transition shadow-gold"
      >
        Check Availability
      </button>
    </form>
  );
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="flex items-center gap-2 text-gold text-[10px] tracking-[0.25em] uppercase mb-2">
        {icon} {label}
      </div>
      {children}
    </label>
  );
}