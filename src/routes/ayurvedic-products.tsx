import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { PageHero, ProductListing } from "@/components/Product";
import type { Product } from "@/data/types";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/ayurvedic-products")({
  head: () => seo("Ayurvedic Products", "Traditional Ayurvedic avshadhi powders prepared from dried herbs, roots and spices."),
  component: Ayur,
});

function Ayur() {
  const { db } = useStore();
  const filter = useCallback((p: Product) => db.categories.find((c) => c.id === p.category)?.type === "ayurvedic", [db.categories]);
  return (
    <>
      <PageHero eyebrow="Ayurvedic avshadhi" title="Traditional Herbal Powders" text="Dried herbs and roots, finely ground and freshly packed." image="/images/ayurvedic-powder.jpg" />
      <section className="container-x py-16">
        <p className="mb-8 rounded-2xl border border-turmeric/40 bg-turmeric/10 px-5 py-4 text-sm text-charcoal">These are traditional herbal preparations. They are not intended to diagnose, treat, cure or prevent any disease. Please consult a qualified practitioner before use.</p>
        <ProductListing baseFilter={filter} />
      </section>
    </>
  );
}
