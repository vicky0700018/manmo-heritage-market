import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Img } from "@/components/Img";
import { ProductCard, SectionTitle } from "@/components/Product";
import { ArrowRightIcon, LeafIcon, PotIcon, QuoteIcon, SparkIcon, StarIcon, TruckIcon } from "@/components/icons";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/")({
  head: () => seo("Traditional Pickles & Ayurvedic Powders", "Authentic Maharashtrian lonche and traditional Ayurvedic avshadhi powders, handmade in Gadchiroli, Maharashtra."),
  component: Home,
});

const featureIcons = [PotIcon, LeafIcon, SparkIcon, StarIcon];

function Home() {
  const { db } = useStore();
  const banner = db.banners.find((b) => b.active) ?? db.banners[0];
  const featuredCats = db.categories.filter((c) => c.featured);
  const featured = db.products.filter((p) => p.featured);
  const best = [...db.products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const pickleIds = new Set(db.categories.filter((c) => c.type === "pickle").map((c) => c.id));
  const pickles = featured.filter((p) => pickleIds.has(p.category)).slice(0, 4);
  const ayur = db.products.filter((p) => db.categories.find((c) => c.id === p.category)?.type === "ayurvedic").slice(0, 3);
  const c = db.content;
  const testimonials = db.testimonials.filter((t) => t.published);

  return (
    <>
      {/* Hero */}
      {banner && (
        <section className="relative overflow-hidden bg-charcoal">
          <Img src={banner.image} alt="Traditional mango pickle in a glass jar with chillies and spices" loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
          <div className="container-x relative flex min-h-[620px] items-center py-20">
            <div className="max-w-2xl animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-turmeric/40 bg-turmeric/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-turmeric"><LeafIcon className="h-4 w-4" />Gadchiroli · Maharashtra</span>
              <h1 className="mt-6 text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">{banner.heading}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80">{banner.description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={banner.cta1Link} className="btn btn-accent">{banner.cta1Label}<ArrowRightIcon className="h-4 w-4" /></a>
                <a href={banner.cta2Link} className="btn btn-outline text-primary-foreground">{banner.cta2Label}</a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trust strip */}
      <section className="border-b border-border bg-beige">
        <div className="container-x grid grid-cols-2 gap-6 py-6 text-sm md:grid-cols-4">
          {[["Small-batch", "Home-style preparation"], ["Whole spices", "Hand-picked & sun-dried"], ["Fresh packing", "Sealed jars & pouches"], ["Free demo shipping", "On orders above ₹999"]].map(([a, b]) => (
            <div key={a} className="flex items-center gap-3"><TruckIcon className="h-6 w-6 shrink-0 text-forest" /><div><p className="font-semibold text-charcoal">{a}</p><p className="text-xs text-muted-foreground">{b}</p></div></div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-20">
        <SectionTitle eyebrow="Shop by category" title="Our Traditional Collections" text="From sun-matured mango lonche to carefully packed herbal powders." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {featuredCats.map((cat) => (
            <Link key={cat.id} to="/shop" search={{ cat: cat.id }} className="group card-lift relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
              <Img src={cat.image} alt={cat.name} className="img-zoom absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-xl text-primary-foreground">{cat.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-primary-foreground/75">{cat.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-turmeric px-3.5 py-1.5 text-xs font-semibold text-charcoal">Explore<ArrowRightIcon className="h-3.5 w-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-beige/60 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Most loved" title="Bestselling Products" center={false} />
            <Link to="/shop" className="btn btn-outline mb-10 text-forest">View all<ArrowRightIcon className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{best.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="container-x py-20">
        <SectionTitle eyebrow="Why choose us" title="Made the way it always has been" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.why.map((f, i) => {
            const Icon = featureIcons[i % featureIcons.length] ?? LeafIcon;
            return (
              <div key={i} className="card-lift rounded-3xl border border-border bg-card p-7 shadow-soft">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-turmeric"><Icon className="h-7 w-7" /></span>
                <h3 className="mt-5 text-xl">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our story */}
      <section className="bg-forest py-20 text-primary-foreground">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <Img src={c.aboutImage} alt="Pickle being prepared by hand in a home kitchen" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
            <div className="absolute -bottom-6 right-6 hidden rounded-2xl bg-turmeric p-5 text-charcoal shadow-lift sm:block"><p className="font-serif text-3xl">Gharguti</p><p className="text-xs uppercase tracking-widest">home-style recipes</p></div>
          </div>
          <div>
            <p className="eyebrow !text-turmeric">Our story</p>
            <h2 className="mt-3 text-3xl md:text-4xl">{c.aboutTitle}</h2>
            <p className="mt-5 leading-relaxed text-primary-foreground/80">{c.aboutText}</p>
            <Link to="/about" className="btn btn-accent mt-8">Read More<ArrowRightIcon className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* Pickles */}
      <section className="container-x py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="relative overflow-hidden rounded-[2rem] bg-pickle p-8 text-primary-foreground">
            <Img src="/images/pickle-collection.jpg" alt="Collection of traditional pickle jars" className="absolute inset-0 h-full w-full object-cover opacity-30" />
            <div className="relative flex h-full flex-col">
              <p className="eyebrow !text-turmeric">Featured collection</p>
              <h2 className="mt-3 text-3xl md:text-4xl">Lonche from the Vidarbha kitchen</h2>
              <p className="mt-4 text-primary-foreground/85">Mango, lemon, chilli, garlic and mixed pickles – matured slowly with whole spices and oil.</p>
              <Link to="/pickles" className="btn btn-accent mt-8 w-fit lg:mt-auto">Shop all pickles</Link>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">{pickles.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      {/* Ayurvedic */}
      <section className="bg-beige/60 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Ayurvedic avshadhi" title="Traditional Herbal Powders" text="Simple herbal powders prepared from dried herbs, roots and spices, packed fresh in airtight packaging." />
          <div className="grid gap-6 md:grid-cols-3">
            {ayur.map((p) => (
              <Link key={p.id} to="/product/$id" params={{ id: p.id }} className="group card-lift overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="aspect-[4/3] overflow-hidden"><Img src={p.image} alt={p.name} className="img-zoom h-full w-full object-cover" /></div>
                <div className="p-6">
                  <h3 className="text-xl">{p.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.short}</p>
                  <p className="mt-3 text-xs"><span className="font-semibold text-forest">Ingredients:</span> <span className="text-muted-foreground">{p.ingredients}</span></p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground">Our herbal products are traditional preparations and are not intended to diagnose, treat, cure or prevent any disease. Please consult a qualified practitioner before use.</p>
          <div className="mt-6 text-center"><Link to="/ayurvedic-products" className="btn btn-primary">Explore Ayurvedic Products</Link></div>
        </div>
      </section>

      {/* Promo */}
      <section className="container-x py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest">
          <Img src={c.promoImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-linear-to-r from-forest via-forest/80 to-transparent" />
          <div className="relative max-w-xl p-10 md:p-16">
            <h2 className="text-3xl text-primary-foreground md:text-5xl">{c.promoTitle}</h2>
            <p className="mt-4 text-primary-foreground/80">{c.promoText}</p>
            <Link to="/shop" className="btn btn-accent mt-8">{c.promoButton}<ArrowRightIcon className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-beige/60 py-20">
          <div className="container-x">
            <SectionTitle eyebrow="Kind words" title="What people say" text="These are demo testimonials shown for presentation only – not real customer reviews." />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((t) => (
                <figure key={t.id} className="card-lift flex flex-col rounded-3xl bg-card p-7 shadow-soft">
                  <QuoteIcon className="h-8 w-8 text-turmeric" />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/85">{t.text}</blockquote>
                  <div className="mt-4 flex gap-0.5 text-turmeric">{Array.from({ length: t.rating }).map((_, i) => <StarIcon key={i} className="h-4 w-4" />)}</div>
                  <figcaption className="mt-3 border-t border-border pt-3"><p className="font-semibold">{t.name}</p><p className="text-xs text-muted-foreground">{t.location} · <span className="font-semibold text-pickle">Demo testimonial</span></p></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </>
  );
}

function Newsletter() {
  const { update, toast, db } = useStore();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return setErr("Please enter a valid email address.");
    if (db.newsletter.some((n) => n.email === v)) return setErr("This email is already subscribed.");
    update((d) => ({ ...d, newsletter: [{ id: `n-${Date.now()}`, email: v, date: new Date().toISOString().slice(0, 10) }, ...d.newsletter] }));
    setErr(""); setDone(true); setEmail(""); toast("Subscribed (demo)");
  };
  return (
    <section className="container-x py-20">
      <div className="rounded-[2.5rem] border border-border bg-card p-10 text-center shadow-soft md:p-14">
        <p className="eyebrow">Newsletter</p>
        <h2 className="mt-2 text-3xl md:text-4xl">Seasonal batches, first to you</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">Get notes on new pickle batches and festive specials. Demo only – no emails are sent.</p>
        {done ? (
          <p className="mx-auto mt-8 max-w-md rounded-2xl bg-sage/15 px-5 py-4 font-medium text-forest">Thank you! You're subscribed to our demo newsletter.</p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" noValidate>
            <label htmlFor="nl-email" className="sr-only">Email address</label>
            <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="field !rounded-full !px-5" />
            <button className="btn btn-primary shrink-0" type="submit">Subscribe</button>
          </form>
        )}
        {err && <p className="mt-3 text-sm text-pickle">{err}</p>}
      </div>
    </section>
  );
}
