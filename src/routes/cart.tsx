import { createFileRoute, Link } from "@tanstack/react-router";
import { Img } from "@/components/Img";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { cartTotals, FREE_SHIPPING_THRESHOLD, inr } from "@/data/pricing";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";
import { useCartLines } from "@/store/useCartLines";

export const Route = createFileRoute("/cart")({
  head: () => seo("Shopping Cart", "Review the items in your MANMO GRUHA UTPADAN demo cart."),
  component: Cart,
});

function Cart() {
  const { setQty, removeFromCart, toast } = useStore();
  const lines = useCartLines();
  const t = cartTotals(lines);
  return (
    <section className="container-x py-14">
      <h1 className="text-4xl">Shopping Cart</h1>
      {lines.length === 0 ? (
        <div className="mt-10 rounded-[2rem] border border-dashed border-border bg-card p-16 text-center">
          <p className="font-serif text-2xl">Your cart is empty</p>
          <p className="mt-2 text-muted-foreground">Add some traditional lonche to get started.</p>
          <Link to="/shop" className="btn btn-primary mt-6">Continue Shopping</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
          <ul className="space-y-4">
            {lines.map((l) => (
              <li key={`${l.productId}-${l.size}`} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 rounded-3xl border border-border bg-card p-4 shadow-soft sm:grid-cols-[100px_minmax(0,1fr)_auto] sm:items-center">
                <Img src={l.image} alt={l.name} className="aspect-square w-full rounded-2xl object-cover" />
                <div className="min-w-0">
                  <Link to="/product/$id" params={{ id: l.productId }} className="font-serif text-lg hover:text-forest">{l.name}</Link>
                  <p className="text-sm text-muted-foreground">{l.size} · {inr(l.price)}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-border">
                      <button aria-label="Decrease quantity" onClick={() => setQty(l.index, l.qty - 1)} className="grid h-9 w-9 place-items-center"><MinusIcon className="h-4 w-4" /></button>
                      <input aria-label="Quantity" value={l.qty} onChange={(e) => { const n = parseInt(e.target.value, 10); if (!Number.isNaN(n)) setQty(l.index, n); }} className="w-10 bg-transparent text-center font-semibold" inputMode="numeric" />
                      <button aria-label="Increase quantity" onClick={() => setQty(l.index, l.qty + 1)} className="grid h-9 w-9 place-items-center"><PlusIcon className="h-4 w-4" /></button>
                    </div>
                    <button onClick={() => { removeFromCart(l.index); toast("Removed from cart"); }} aria-label={`Remove ${l.name}`} className="grid h-9 w-9 place-items-center rounded-full text-pickle hover:bg-pickle/10"><TrashIcon className="h-4 w-4" /></button>
                  </div>
                </div>
                <p className="col-span-2 text-right text-lg font-bold text-forest sm:col-span-1">{inr(l.price * l.qty)}</p>
              </li>
            ))}
          </ul>
          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
            <h2 className="text-2xl">Order Summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-semibold">{inr(t.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping (demo)</dt><dd className="font-semibold">{t.shipping ? inr(t.shipping) : "Free"}</dd></div>
              {t.shipping > 0 && <p className="rounded-xl bg-turmeric/15 px-3 py-2 text-xs">Add {inr(FREE_SHIPPING_THRESHOLD - t.subtotal)} more for free demo shipping.</p>}
              <div className="flex justify-between border-t border-border pt-3 text-lg"><dt className="font-serif">Total</dt><dd className="font-bold text-forest">{inr(t.total)}</dd></div>
            </dl>
            <Link to="/checkout" className="btn btn-primary mt-6 w-full">Proceed to Checkout</Link>
            <Link to="/shop" className="btn btn-outline mt-3 w-full text-forest">Continue Shopping</Link>
          </aside>
        </div>
      )}
    </section>
  );
}
