import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeader } from "@/components/site/SectionHeader";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Global Hotels Nigeria" },
      { name: "description", content: "Three distinguished hotels under one umbrella in Ibara GRA, Abeokuta." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-40 pb-20 md:pb-28">
        <div className="container-luxe max-w-4xl">
          <div className="gold-divider mb-5">About Us</div>
          <h1 className="text-4xl md:text-6xl leading-[1.1]">Warm Nigerian hospitality, three signature addresses.</h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Global Hotels Nigeria is a hospitality group rooted in the serene neighbourhood of Ibara GRA,
            Abeokuta. Across House 5, Mercy Haven and Peace Vil we offer comfort, convenience,
            affordability and personalised service that travellers remember.
          </p>
        </div>
      </section>
      <section className="pb-24">
        <div className="container-luxe">
          <img src={hero3} alt="Lobby" className="w-full aspect-[21/9] object-cover" />
        </div>
      </section>
      <section className="pb-24 md:pb-32">
        <div className="container-luxe grid md:grid-cols-3 gap-8">
          {[
            { t: "Our Promise", d: "Every guest is welcomed as family. Personalised service from arrival to checkout." },
            { t: "Our Location", d: "Ibara GRA, Abeokuta — secure, serene and minutes from the city's best attractions." },
            { t: "Our Range", d: "Three brands, three experiences — there's a Global Hotel for every budget and taste." },
          ].map((b) => (
            <div key={b.t} className="border-l-2 border-gold pl-6">
              <h3 className="text-2xl mb-3">{b.t}</h3>
              <p className="text-muted-foreground">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-20 bg-onyx text-white text-center">
        <div className="container-luxe">
          <SectionHeader eyebrow="Visit" title="We'd love to host you" light />
          <Link to="/contact" className="inline-block px-8 py-4 bg-gradient-gold text-onyx text-sm font-medium tracking-[0.2em] uppercase">Book a Stay</Link>
        </div>
      </section>
    </SiteLayout>
  ),
});