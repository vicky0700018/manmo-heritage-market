import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckIcon } from "@/components/icons";
import { inr } from "@/data/pricing";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/order-confirmation/$id")({
  head: () => seo("Order Confirmed", "Your demo order confirmation."),
  component: Confirm,
});

function Confirm() {
  const { id } = Route.useParams();
  const { db } = useStore();
  const o = db.orders.find((x) => x.id === id);
  return (
    <section className="container-x py-20">
      <div className="mx-auto max-w-xl rounded-[2rem] border border-border bg-card p-10 text-center shadow-soft">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage text-primary-foreground"><CheckIcon className="h-8 w-8" /></span>
        <h1 className="mt-6 text-3xl">Thank you! Demo order placed</h1>
        <p className="mt-2 text-muted-foreground">Order ID <span className="font-bold text-forest">{id}</span></p>
        {o && <p className="mt-2 text-sm">{o.items.length} item(s) · Total {inr(o.total)}</p>}
        <p className="mt-4 text-xs text-muted-foreground">This is a demo – no payment was taken and no real order was processed.</p>
        <Link to="/shop" className="btn btn-primary mt-6">Continue Shopping</Link>
      </div>
    </section>
  );
}
