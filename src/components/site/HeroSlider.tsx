import { useEffect, useState } from "react";
import peaceExterior from "@/assets/peace-exterior.jpg.asset.json";
import peaceRoom1 from "@/assets/peace-room-1.jpg.asset.json";
import peaceRoom3 from "@/assets/peace-room-3.jpg.asset.json";
import peaceRoom5 from "@/assets/peace-room-5.jpg.asset.json";

const SLIDES = [peaceExterior.url, peaceRoom3.url, peaceRoom1.url, peaceRoom5.url];

export function HeroSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {SLIDES.map((src, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ${idx === i ? "opacity-100" : "opacity-0"}`}
        >
          <img
            src={src}
            alt=""
            className={`w-full h-full object-cover ${idx === i ? "animate-ken-burns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-onyx/55" />
      <div className="absolute inset-0 bg-gradient-hero" />
    </div>
  );
}