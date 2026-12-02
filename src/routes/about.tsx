import { createFileRoute, Link } from "@tanstack/react-router";
import { Img } from "@/components/Img";
import { PageHero, SectionTitle } from "@/components/Product";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/about")({
  head: () => seo("About Us", "Learn about MANMO GRUHA UTPADAN, a Gadchiroli-based maker of traditional pickles and Ayurvedic avshadhi powders."),
  component: About,
});

function About() {
  const { db } = useStore();
  const c = db.content;
  return (
    <>
      <PageHero eyebrow="About us" title="Rooted in Gadchiroli, made with tradition" text="A small food manufacturing unit crafting lonche and herbal powders the home-style way." image="/images/herbs-ingredients.jpg" />
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <Img src={c.aboutImage} alt="Preparing pickle by hand" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-2 text-3xl md:text-4xl">{c.aboutTitle}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{c.aboutText}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-beige p-5"><dt className="text-xs uppercase tracking-widest text-sage">Location</dt><dd className="mt-1 font-serif text-lg">{db.settings.address}</dd></div>
            <div className="rounded-2xl bg-beige p-5"><dt className="text-xs uppercase tracking-widest text-sage">What we make</dt><dd className="mt-1 font-serif text-lg">Lonche & Avshadhi Powder</dd></div>
          </dl>
        </div>
      </section>
      <section className="bg-beige/60 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Our activities" title="What we do" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Traditional Pickles (Lonche)", "Manufacture and sale of mango, lemon, chilli, garlic, mixed and other Maharashtrian pickles.", "/images/mixed-pickle.jpg"],
              ["Ayurvedic Avshadhi Powder", "Manufacture and sale of traditional herbal powders prepared from dried herbs and roots.", "/images/ayurvedic-powder.jpg"],
              ["Homemade Specialities", "Traditional food products like metkut and hand-rolled papad.", "/images/traditional-foods.jpg"],
            ].map(([t, d, img]) => (
              <div key={t} className="group card-lift overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="aspect-[4/3] overflow-hidden"><Img src={img ?? ""} alt={t ?? ""} className="img-zoom h-full w-full object-cover" /></div>
                <div className="p-6"><h3 className="text-xl">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-x py-20 text-center">
        <h2 className="text-3xl">Taste the tradition</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link to="/shop" className="btn btn-primary">Shop products</Link><Link to="/our-story" className="btn btn-outline text-forest">Read our story</Link></div>
      </section>
    </>
  );
}
