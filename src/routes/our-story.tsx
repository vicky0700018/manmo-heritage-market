import { createFileRoute, Link } from "@tanstack/react-router";
import { Img } from "@/components/Img";
import { PageHero } from "@/components/Product";
import { seo } from "@/data/seo";

export const Route = createFileRoute("/our-story")({
  head: () => seo("Our Story", "The story and philosophy behind MANMO GRUHA UTPADAN's traditional pickles and herbal powders."),
  component: Story,
});

const steps = [
  { t: "Choosing the produce", d: "Raw mangoes, lemons, chillies and garlic are chosen in season and cut by hand.", img: "/images/pickle-preparation.jpg" },
  { t: "Roasting the spices", d: "Whole mustard, fenugreek and chillies are sun-dried and ground for each batch.", img: "/images/herbs-ingredients.jpg" },
  { t: "Patient maturing", d: "Jars rest in the sun, covered with cotton cloth, until the flavours settle.", img: "/images/brand-story.jpg" },
  { t: "Packed with care", d: "Every jar and pouch is sealed fresh and labelled by batch.", img: "/images/pickle-collection.jpg" },
];

function Story() {
  return (
    <>
      <PageHero eyebrow="Our story" title="A recipe book passed down, one jar at a time" text="Our philosophy is simple: keep the old methods, keep the ingredients honest, and let time do its work." image="/images/brand-story.jpg" />
      <section className="container-x py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-serif text-2xl leading-relaxed text-charcoal md:text-3xl">“In every Maharashtrian home, the pickle jar is a quiet keeper of memory. We started MANMO GRUHA UTPADAN to share that taste beyond our kitchen.”</p>
          <p className="mt-4 text-sm text-muted-foreground">— Brand story (demo copy)</p>
        </div>
        <div className="mt-16 space-y-16">
          {steps.map((s, i) => (
            <div key={s.t} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <Img src={s.img} alt={s.t} className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
              <div>
                <span className="font-serif text-6xl text-turmeric">0{i + 1}</span>
                <h2 className="mt-2 text-3xl">{s.t}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-20 text-center"><Link to="/shop" className="btn btn-primary">Explore our products</Link></div>
      </section>
    </>
  );
}
