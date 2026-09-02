import { useEffect, useState } from "react";

export function HeroSlider({ slides }: { slides: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length]);
  return (
    <div className="absolute inset-0 overflow-hidden">
      {slides.map((src, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ${idx === i ? "opacity-100" : "opacity-0"}`}
        >
          <img
            src={src}
            alt=""
            loading={idx === 0 ? "eager" : "lazy"}
            fetchPriority={idx === 0 ? "high" : "low"}
            className={`w-full h-full object-cover ${idx === i ? "animate-ken-burns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-onyx/65" />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, oklch(0.14 0.03 150 / 0.8) 0%, oklch(0.14 0.03 150 / 0.35) 55%, transparent 100%)" }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute bottom-7 right-6 md:right-10 z-20 flex items-center gap-2.5">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Show photo ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-[3px] transition-all duration-500 ${idx === i ? "w-10 bg-gold" : "w-5 bg-white/45 hover:bg-white/70"}`}
          />
        ))}
      </div>
    </div>
  );
}
