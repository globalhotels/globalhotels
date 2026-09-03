import { useMemo, useState } from "react";
import { Calendar, Users, BedDouble, Building2, MessageCircle } from "lucide-react";
import { HOTELS, naira, waLink, SITE } from "@/lib/site";

export function BookingForm({ defaultHotel }: { defaultHotel?: string }) {
  const [slug, setSlug] = useState(defaultHotel ?? HOTELS[0].slug);
  const hotel = useMemo(() => HOTELS.find((h) => h.slug === slug) ?? HOTELS[0], [slug]);
  const [roomName, setRoomName] = useState(hotel.rooms[0].name);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const room = hotel.rooms.find((r) => r.name === roomName) ?? hotel.rooms[0];

  const onHotelChange = (value: string) => {
    setSlug(value);
    const next = HOTELS.find((h) => h.slug === value);
    if (next) setRoomName(next.rooms[0].name);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hello ${SITE.short}, I would like to make a reservation.`,
      `Hotel: ${hotel.name}`,
      `Room: ${room.name} (${naira(room.price)} per night)`,
      `Check-in: ${checkIn || "to be confirmed"}`,
      `Check-out: ${checkOut || "to be confirmed"}`,
      `Guests: ${guests}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  const inputBase =
    "w-full bg-transparent border-0 border-b border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-gold pb-2 pt-1 text-sm";

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={submit} className="bg-onyx-soft/95 backdrop-blur-md border border-white/10 p-6 md:p-8 shadow-luxe">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <h2 className="font-serif text-2xl text-white">Check availability & book</h2>
        <p className="text-xs text-white/60">Instant confirmation on WhatsApp — no card needed</p>
      </div>
      <div className="grid gap-6 md:grid-cols-5">
        <Field icon={<Building2 className="w-4 h-4" />} label="Hotel">
          <select className={inputBase} value={slug} onChange={(e) => onHotelChange(e.target.value)}>
            {HOTELS.map((h) => (
              <option key={h.slug} value={h.slug} className="bg-onyx">{h.name}</option>
            ))}
          </select>
        </Field>
        <Field icon={<BedDouble className="w-4 h-4" />} label="Room type">
          <select className={inputBase} value={roomName} onChange={(e) => setRoomName(e.target.value)}>
            {hotel.rooms.map((r) => (
              <option key={r.name} value={r.name} className="bg-onyx">
                {r.name} — {naira(r.price)}
              </option>
            ))}
          </select>
        </Field>
        <Field icon={<Calendar className="w-4 h-4" />} label="Check-in">
          <input type="date" min={today} className={inputBase} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
        </Field>
        <Field icon={<Calendar className="w-4 h-4" />} label="Check-out">
          <input type="date" min={checkIn || today} className={inputBase} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
        </Field>
        <Field icon={<Users className="w-4 h-4" />} label="Guests">
          <select className={inputBase} value={guests} onChange={(e) => setGuests(e.target.value)}>
            {["1", "2", "3", "4", "5+"].map((n) => (
              <option key={n} value={n} className="bg-onyx">{n}</option>
            ))}
          </select>
        </Field>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <button
          type="submit"
          className="w-full sm:w-auto sm:px-12 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase hover:opacity-90 transition shadow-gold flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4" /> Book now on WhatsApp
        </button>
        <a
          href={`tel:${SITE.phone}`}
          className="w-full sm:w-auto sm:px-10 py-4 border border-white/25 text-white text-xs font-semibold tracking-[0.2em] uppercase text-center hover:border-gold hover:text-gold transition"
        >
          Call {SITE.phoneDisplay}
        </a>
        <p className="text-sm text-white/70">
          {room.name} at {hotel.name} — <span className="text-white font-semibold font-serif">{naira(room.price)}</span> per night
        </p>
      </div>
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
