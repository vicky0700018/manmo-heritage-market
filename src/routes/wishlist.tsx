import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/Product";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/wishlist")({
  head: () => seo("Wishlist", "Your saved MANMO GRUHA UTPADAN products."),
  component: Wishlist,
});

function Wishlist() {
  const { wishlist, db } = useStore();
  const items = db.products.filter((p) => wishlist.includes(p.id));
  return (
    <section className="container-x py-14">
      <h1 className="text-4xl">Wishlist</h1>
      {items.length === 0 ? (
        <div className="mt-10 rounded-[2rem] border border-dashed border-border bg-card p-16 text-center">
          <p className="font-serif text-2xl">Your wishlist is empty</p>
          <p className="mt-2 text-muted-foreground">Tap the heart on any product to save it here.</p>
          <Link to="/shop" className="btn btn-primary mt-6">Browse products</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </section>
  );
}
