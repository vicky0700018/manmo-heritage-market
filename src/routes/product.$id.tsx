import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Img } from "@/components/Img";
import { CartIcon, CheckIcon, HeartIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { ProductCard, Rating, SectionTitle } from "@/components/Product";
import { discountPercent, inr, sizeOriginal } from "@/data/pricing";
import { seed } from "@/data/seed";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const p = seed.products.find((x) => x.id === params.id);
    return p ? seo(p.name, p.short) : seo("Product", "Product details from MANMO GRUHA UTPADAN.");
  },
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const { db, hydrated, addToCart, toggleWishlist, wishlist, toast } = useStore();
  const p = db.products.find((x) => x.id === id);
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"desc" | "ing" | "store" | "info">("desc");
  useEffect(() => { setImg(0); setSize(0); setQty(1); }, [id]);

  if (!p) {
    return (
      <div className="container-x py-32 text-center">
        <h1 className="text-3xl">{hydrated ? "Product not found" : "Loading…"}</h1>
        {hydrated && <Link to="/shop" className="btn btn-primary mt-6">Back to shop</Link>}
      </div>
    );
  }
  const gallery = Array.from(new Set([p.image, ...p.gallery])).filter(Boolean);
  const sel = p.sizes[size] ?? { label: "Standard", price: p.price };
  const orig = sizeOriginal(sel.price, p.price, p.originalPrice);
  const off = discountPercent(sel.price, orig);
  const cat = db.categories.find((c) => c.id === p.category);
  const related = db.products.filter((x) => x.id !== p.id && (x.category === p.category || db.categories.find((c) => c.id === x.category)?.type === cat?.type)).slice(0, 4);
  const inWish = wishlist.includes(p.id);
  const tabs = { desc: p.description, ing: p.ingredients, store: p.storage, info: "" } as const;

  return (
    <>
      <div className="container-x pt-8 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-forest">Home</Link> / <Link to="/shop" className="hover:text-forest">Shop</Link> / <span className="text-charcoal">{p.name}</span>
      </div>
      <section className="container-x grid gap-12 py-10 lg:grid-cols-2">
        <div>
          <div className="group aspect-square overflow-hidden rounded-[2rem] bg-beige shadow-soft">
            <Img src={gallery[img] ?? p.image} alt={p.name} loading="eager" className="img-zoom h-full w-full object-cover" />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.map((g, i) => (
                <button key={g} onClick={() => setImg(i)} aria-label={`Show image ${i + 1}`} className={`h-20 w-20 overflow-hidden rounded-2xl ring-2 transition ${i === img ? "ring-forest" : "ring-transparent opacity-70 hover:opacity-100"}`}>
                  <Img src={g} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="eyebrow">{cat?.name}</p>
          <h1 className="mt-2 text-3xl md:text-4xl">{p.name}</h1>
          <div className="mt-3"><Rating value={p.rating} /></div>
          <p className="mt-4 text-muted-foreground">{p.short}</p>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-forest">{inr(sel.price)}</span>
            {off > 0 && <><span className="text-lg text-muted-foreground line-through">{inr(orig)}</span><span className="rounded-full bg-pickle px-2.5 py-1 text-xs font-bold text-primary-foreground">{off}% OFF</span></>}
          </div>
          <p className={`mt-2 text-sm font-medium ${p.stock === "out" ? "text-pickle" : "text-sage"}`}>{p.stock === "in" ? "In stock" : p.stock === "low" ? "Only a few left" : "Out of stock"}</p>
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold">Size</p>
            <div className="flex flex-wrap gap-2">
              {p.sizes.map((s, i) => (
                <button key={s.label} onClick={() => setSize(i)} className={`rounded-full border px-4 py-2 text-sm transition ${i === size ? "border-forest bg-forest text-primary-foreground" : "border-border bg-card hover:border-forest"}`}>{s.label} · {inr(s.price)}</button>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-border bg-card">
              <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-12 w-12 place-items-center"><MinusIcon className="h-4 w-4" /></button>
              <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(99, q + 1))} className="grid h-12 w-12 place-items-center"><PlusIcon className="h-4 w-4" /></button>
            </div>
            <button disabled={p.stock === "out"} onClick={() => { addToCart(p.id, sel.label, qty); toast(`${qty} × ${p.name} added to cart`); }} className="btn btn-primary flex-1 !py-3.5"><CartIcon className="h-4 w-4" />Add to Cart</button>
            <button onClick={() => { toggleWishlist(p.id); toast(inWish ? "Removed from wishlist" : "Added to wishlist"); }} aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"} className={`grid h-12 w-12 place-items-center rounded-full border border-border bg-card ${inWish ? "text-pickle" : ""}`}><HeartIcon filled={inWish} /></button>
          </div>
          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            {["Small-batch, home-style preparation", "Free demo shipping on orders above ₹999", "Sealed fresh in jars / airtight pouches"].map((t) => <li key={t} className="flex gap-2"><CheckIcon className="h-4 w-4 text-sage" />{t}</li>)}
          </ul>
          <div className="mt-8 rounded-3xl border border-border bg-card p-6">
            <div className="flex flex-wrap gap-2 border-b border-border pb-3">
              {([["desc", "Description"], ["ing", "Ingredients"], ["store", "Storage"], ["info", "Product Info"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={`rounded-full px-4 py-1.5 text-sm ${tab === k ? "bg-forest text-primary-foreground" : "hover:bg-beige"}`}>{l}</button>
              ))}
            </div>
            {tab === "info" ? (
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <dt className="text-muted-foreground">Category</dt><dd>{cat?.name}</dd>
                <dt className="text-muted-foreground">Sizes</dt><dd>{p.sizes.map((s) => s.label).join(", ")}</dd>
                <dt className="text-muted-foreground">Made in</dt><dd>Gadchiroli, Maharashtra</dd>
                <dt className="text-muted-foreground">Manufacturer</dt><dd>{db.settings.siteName}</dd>
              </dl>
            ) : <p className="mt-4 text-sm leading-relaxed text-charcoal/85">{tabs[tab]}</p>}
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="container-x pb-20">
          <SectionTitle eyebrow="You may also like" title="Related Products" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div>
        </section>
      )}
    </>
  );
}
