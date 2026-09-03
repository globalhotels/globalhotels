import { BedDouble, Check, MessageCircle, Users } from "lucide-react";
import { bookRoomLink, naira, type Room } from "@/lib/site";

export function RoomCard({ room, hotelName }: { room: Room; hotelName: string }) {
  return (
    <article className="bg-card border border-border overflow-hidden hover-lift flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={room.image}
          alt={`${room.name} at ${hotelName}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-105"
        />
        <div className="absolute bottom-0 right-0 bg-white px-4 py-2.5 text-right shadow-luxe border-l-4 border-gold">
          <div className="text-[10px] tracking-[0.15em] uppercase text-onyx/60 font-semibold">Per night</div>
          <div className="font-serif text-2xl text-onyx leading-none">{naira(room.price)}</div>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl mb-1">{room.name}</h3>
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">{hotelName}</p>
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-5">
          <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4 text-gold" /> {room.beds}</span>
          <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-gold" /> {room.guests}</span>
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground mb-6">
          {room.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" /> {f}
            </li>
          ))}
        </ul>
        <a
          href={bookRoomLink(hotelName, room)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto w-full px-5 py-3.5 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase text-center flex items-center justify-center gap-2 hover:opacity-90 transition"
        >
          <MessageCircle className="w-4 h-4" /> Book this room
        </a>
      </div>
    </article>
  );
}
