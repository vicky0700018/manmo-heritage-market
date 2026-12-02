import { createFileRoute } from "@tanstack/react-router";
import { useCallback } from "react";
import { PageHero, ProductListing } from "@/components/Product";
import type { Product } from "@/data/types";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/pickles")({
  head: () => seo("Pickles Collection", "Traditional Maharashtrian lonche – mango, lemon, green chilli, garlic, mixed and more."),
  component: Pickles,
});

function Pickles() {
  const { db } = useStore();
  const filter = useCallback((p: Product) => db.categories.find((c) => c.id === p.category)?.type === "pickle", [db.categories]);
  return (
    <>
      <PageHero eyebrow="Pickles collection" title="Traditional Lonche" text="Hand-cut, sun-matured and spiced the Maharashtrian way." image="/images/mixed-pickle.jpg" />
      <section className="container-x py-16"><ProductListing baseFilter={filter} /></section>
    </>
  );
}
