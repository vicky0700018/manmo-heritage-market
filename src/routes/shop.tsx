import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ProductListing } from "@/components/Product";
import { seo } from "@/data/seo";

type S = { q?: string; cat?: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): S => {
    const out: S = {};
    if (typeof s["q"] === "string" && s["q"]) out.q = s["q"];
    if (typeof s["cat"] === "string" && s["cat"]) out.cat = s["cat"];
    return out;
  },
  head: () => seo("Shop All Products", "Browse traditional Maharashtrian pickles, Ayurvedic herbal powders and homemade food products."),
  component: Shop,
});

function Shop() {
  const { q, cat } = Route.useSearch();
  return (
    <>
      <PageHero eyebrow="Shop" title="All Products" text="Pickles, herbal powders and homemade specialities – filter, sort and find your favourites." image="/images/pickle-collection.jpg" />
      <section className="container-x py-16">
        <ProductListing key={`${q ?? ""}|${cat ?? ""}`} initialQ={q ?? ""} initialCat={cat ?? "all"} />
      </section>
    </>
  );
}
