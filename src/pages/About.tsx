import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeader } from "@/components/site/SectionHeader";
import { PropertyStrip } from "@/components/site/PropertyStrip";
import { HOTELS, SITE } from "@/lib/site";

export default function About() {
  const peace = HOTELS[0];
  return (
    <SiteLayout>
      <section className="pt-36 pb-16 md:pb-20">
        <div className="container-luxe max-w-4xl">
          <div className="gold-divider mb-5">About us</div>
          <h1 className="text-4xl md:text-6xl leading-[1.1]">
            Three hotels in Abeokuta, one standard of hospitality.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            {SITE.name} is a family-run hospitality group in the quiet, secure Ibara area of Abeokuta,
            Ogun State. Across Peace Villa, House 5 and Mercy Haven we offer clean, comfortable rooms at
            honest prices — backed by a team that treats every guest personally.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-luxe">
          <img
            src={peace.gallery[7]}
            alt="Peace Villa exterior, Abeokuta"
            className="w-full aspect-[21/9] object-cover"
          />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-luxe grid md:grid-cols-3 gap-8">
          {[
            { t: "Our promise", d: "Rooms prepared and inspected before every arrival, 24-hour reception, and staff who answer straight away." },
            { t: "Our location", d: `${SITE.location} — restful, well secured and minutes from Olumo Rock, the Presidential Library and the stadium.` },
            { t: "Our range", d: "Eleven room types from ₦20,000 to ₦50,000 a night, so there is a comfortable option for every budget." },
          ].map((b) => (
            <div key={b.t} className="border-l-2 border-gold pl-6">
              <h2 className="text-2xl mb-3">{b.t}</h2>
              <p className="text-muted-foreground leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-onyx text-white">
        <div className="container-luxe">
          <SectionHeader eyebrow="Our hotels" title="Choose where to stay" light />
          <PropertyStrip />
          <div className="mt-12 text-center">
            <Link to="/rooms" className="inline-block px-8 py-4 bg-gradient-gold text-onyx text-xs font-semibold tracking-[0.2em] uppercase">
              See all rooms & rates
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
