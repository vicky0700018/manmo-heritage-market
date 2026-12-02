import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { discountPercent, inr } from "@/data/pricing";
import type { Product } from "@/data/types";
import { useStore } from "@/store/store";
import { Img } from "./Img";
import { CartIcon, EyeIcon, GridIcon, HeartIcon, ListIcon, StarIcon } from "./icons";

export function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground" title="Demo rating">
      <StarIcon className="h-3.5 w-3.5 text-turmeric" />
      <span className="font-semibold text-charcoal">{value.toFixed(1)}</span>
      <span className="rounded bg-beige px-1.5 py-0.5 text-[10px] uppercase tracking-wide">Demo</span>
    </span>
  );
}

export function ProductCard({ product: p, layout = "grid" }: { product: Product; layout?: "grid" | "list" }) {
  const { addToCart, toggleWishlist, wishlist, toast, db } = useStore();
  const off = discountPercent(p.price, p.originalPrice);
  const inWish = wishlist.includes(p.id);
  const cat = db.categories.find((c) => c.id === p.category);
  const add = () => {
    const size = p.sizes[0]?.label ?? "Standard";
    addToCart(p.id, size);
    toast(`${p.name} added to cart`);
  };
  const wish = () => {
    toggleWishlist(p.id);
    toast(inWish ? "Removed from wishlist" : "Added to wishlist");
  };
  return (
    <article className={`group card-lift relative flex overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft ${layout === "list" ? "flex-col sm:flex-row" : "flex-col"}`}>
      <Link to="/product/$id" params={{ id: p.id }} className={`relative block overflow-hidden bg-beige ${layout === "list" ? "aspect-square sm:w-60 sm:shrink-0" : "aspect-square"}`}>
        <Img src={p.image} alt={p.name} className="img-zoom h-full w-full object-cover" />
        {off > 0 && <span className="absolute left-3 top-3 rounded-full bg-pickle px-2.5 py-1 text-[11px] font-bold text-primary-foreground">{off}% OFF</span>}
        {p.stock === "out" && <span className="absolute inset-x-3 bottom-3 rounded-full bg-charcoal/85 py-1 text-center text-xs font-semibold text-primary-foreground">Out of stock</span>}
      </Link>
      <button onClick={wish} aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"} className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-card/90 shadow transition hover:scale-110 ${inWish ? "text-pickle" : "text-charcoal"}`}>
        <HeartIcon filled={inWish} className="h-[18px] w-[18px]" />
      </button>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold uppercase tracking-[0.14em] text-sage">{cat?.name ?? "Product"}</span>
          <Rating value={p.rating} />
        </div>
        <h3 className="mt-2 font-serif text-lg leading-snug text-charcoal">
          <Link to="/product/$id" params={{ id: p.id }} className="hover:text-forest">{p.name}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.short}</p>
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-forest">{inr(p.price)}</span>
            {off > 0 && <span className="text-sm text-muted-foreground line-through">{inr(p.originalPrice)}</span>}
            <span className="text-xs text-muted-foreground">/ {p.sizes[0]?.label}</span>
          </div>
          <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
            <button onClick={add} disabled={p.stock === "out"} className="btn btn-primary !px-4 !py-2.5"><CartIcon className="h-4 w-4" />Add to Cart</button>
            <Link to="/product/$id" params={{ id: p.id }} className="btn btn-outline !px-3.5 !py-2.5 text-forest" aria-label={`View details of ${p.name}`}><EyeIcon className="h-4 w-4" /><span className="hidden sm:inline">Details</span></Link>
          </div>
        </div>
      </div>
    </article>
  );
}

type ListingProps = { baseFilter?: (p: Product) => boolean; initialQ?: string; initialCat?: string };
const PAGE = 8;

export function ProductListing({ baseFilter, initialQ = "", initialCat = "all" }: ListingProps) {
  const { db } = useStore();
  const pool = useMemo(() => db.products.filter((p) => (baseFilter ? baseFilter(p) : true)), [db.products, baseFilter]);
  const cats = db.categories.filter((c) => pool.some((p) => p.category === c.id));
  const maxPrice = Math.max(100, ...pool.map((p) => p.price));
  const [q, setQ] = useState(initialQ);
  const [cat, setCat] = useState(initialCat);
  const [max, setMax] = useState<number | null>(null);
  const [sort, setSort] = useState("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [shown, setShown] = useState(PAGE);
  const limit = max ?? maxPrice;

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const r = pool.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        p.price <= limit &&
        (!term || `${p.name} ${p.short} ${p.ingredients}`.toLowerCase().includes(term)),
    );
    const sorted = [...r];
    if (sort === "low") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "high") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "new") sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    else sorted.sort((a, b) => b.popularity - a.popularity);
    return sorted;
  }, [pool, q, cat, limit, sort]);

  const reset = () => { setQ(""); setCat("all"); setMax(null); setSort("popular"); };

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="h-fit space-y-6 rounded-3xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
        <div>
          <label htmlFor="pl-search" className="mb-2 block text-sm font-semibold">Search</label>
          <input id="pl-search" className="field" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} placeholder="Name or ingredient…" />
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Category</p>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {[{ id: "all", name: "All" }, ...cats].map((c) => (
              <button key={c.id} onClick={() => { setCat(c.id); setShown(PAGE); }} className={`rounded-full px-3.5 py-1.5 text-left text-sm transition ${cat === c.id ? "bg-forest text-primary-foreground" : "bg-beige text-charcoal hover:bg-border"}`}>{c.name}</button>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="pl-price" className="mb-2 flex justify-between text-sm font-semibold"><span>Max price</span><span className="text-forest">{inr(limit)}</span></label>
          <input id="pl-price" type="range" min={50} max={maxPrice} step={10} value={limit} onChange={(e) => setMax(Number(e.target.value))} className="w-full accent-forest" />
        </div>
        <button onClick={reset} className="text-sm font-semibold text-pickle hover:underline">Reset filters</button>
      </aside>
      <div className="min-w-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground"><span className="font-semibold text-charcoal">{list.length}</span> products</p>
          <div className="flex items-center gap-2">
            <label htmlFor="pl-sort" className="sr-only">Sort</label>
            <select id="pl-sort" value={sort} onChange={(e) => setSort(e.target.value)} className="field !w-auto !py-2">
              <option value="popular">Popularity</option>
              <option value="new">Newest</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
            <button aria-label="Grid view" onClick={() => setView("grid")} className={`grid h-10 w-10 place-items-center rounded-xl ${view === "grid" ? "bg-forest text-primary-foreground" : "bg-beige"}`}><GridIcon className="h-4 w-4" /></button>
            <button aria-label="List view" onClick={() => setView("list")} className={`grid h-10 w-10 place-items-center rounded-xl ${view === "list" ? "bg-forest text-primary-foreground" : "bg-beige"}`}><ListIcon className="h-4 w-4" /></button>
          </div>
        </div>
        {list.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card p-12 text-center">
            <p className="font-serif text-xl">No products match your filters</p>
            <button onClick={reset} className="btn btn-primary mt-4">Clear filters</button>
          </div>
        ) : (
          <div className={view === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-5"}>
            {list.slice(0, shown).map((p) => <ProductCard key={p.id} product={p} layout={view} />)}
          </div>
        )}
        {shown < list.length && (
          <div className="mt-10 text-center"><button onClick={() => setShown((s) => s + PAGE)} className="btn btn-outline text-forest">Load more</button></div>
        )}
      </div>
    </div>
  );
}

export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-forest">
      <Img src={image} alt="" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-linear-to-r from-forest via-forest/85 to-forest/30" />
      <div className="container-x relative py-20 md:py-28">
        <p className="eyebrow !text-turmeric">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl text-4xl text-primary-foreground md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-primary-foreground/80">{text}</p>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-3xl text-charcoal md:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-muted-foreground">{text}</p>}
    </div>
  );
}
