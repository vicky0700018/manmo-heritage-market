import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { cartTotals, inr } from "@/data/pricing";
import { seo } from "@/data/seo";
import type { CustomerInfo } from "@/data/types";
import { useStore } from "@/store/store";
import { useCartLines } from "@/store/useCartLines";

export const Route = createFileRoute("/checkout")({
  head: () => seo("Checkout", "Demo checkout for MANMO GRUHA UTPADAN."),
  component: Checkout,
});

const empty: CustomerInfo & { notes: string } = { name: "", phone: "", email: "", address: "", city: "", state: "Maharashtra", pin: "", notes: "" };

function Checkout() {
  const { update, clearCart } = useStore();
  const lines = useCartLines();
  const t = cartTotals(lines);
  const navigate = useNavigate();
  const [f, setF] = useState(empty);
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er["name"] = "Required";
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, "").slice(-10))) er["phone"] = "Enter a valid 10-digit mobile number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er["email"] = "Enter a valid email";
    if (!f.address.trim()) er["address"] = "Required";
    if (!f.city.trim()) er["city"] = "Required";
    if (!f.state.trim()) er["state"] = "Required";
    if (!/^\d{6}$/.test(f.pin)) er["pin"] = "Enter a 6-digit PIN code";
    setErr(er);
    if (Object.keys(er).length) return;
    const id = `MGU-${Date.now().toString().slice(-7)}`;
    const { notes, ...customer } = f;
    const now = new Date().toISOString();
    update((d) => ({
      ...d,
      orders: [{ id, date: now, customer, notes, status: "Pending", items: lines.map((l) => ({ productId: l.productId, name: l.name, size: l.size, price: l.price, qty: l.qty, image: l.image })), ...t }, ...d.orders],
      customers: d.customers.some((c) => c.id === customer.email) ? d.customers : [{ ...customer, id: customer.email, joined: now.slice(0, 10) }, ...d.customers],
    }));
    clearCart();
    navigate({ to: "/order-confirmation/$id", params: { id } });
  };
  if (lines.length === 0) return <section className="container-x py-24 text-center"><h1 className="text-3xl">Your cart is empty</h1><Link to="/shop" className="btn btn-primary mt-6">Continue Shopping</Link></section>;
  const F = (k: keyof typeof empty, label: string, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`co-${k}`} className="mb-1.5 block text-sm font-medium">{label}</label>
      {k === "address" || k === "notes" ? <textarea id={`co-${k}`} rows={3} className="field" value={f[k]} onChange={set(k)} /> : <input id={`co-${k}`} className="field" value={f[k]} onChange={set(k)} />}
      {err[k] && <p className="mt-1 text-xs text-pickle">{err[k]}</p>}
    </div>
  );
  return (
    <section className="container-x py-14">
      <h1 className="text-4xl">Checkout</h1>
      <p className="mt-2 text-sm text-muted-foreground">Demo checkout – no payment is collected and no real order is processed.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <form onSubmit={submit} noValidate className="grid gap-4 rounded-3xl border border-border bg-card p-8 shadow-soft sm:grid-cols-2">
          {F("name", "Customer Name")}{F("phone", "Mobile Number")}{F("email", "Email", true)}{F("address", "Complete Address", true)}{F("city", "City")}{F("state", "State")}{F("pin", "PIN Code")}{F("notes", "Order Notes (optional)", true)}
          <button type="submit" className="btn btn-primary sm:col-span-2">Place Demo Order · {inr(t.total)}</button>
        </form>
        <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-2xl">Order Summary</h2>
          <ul className="mt-4 space-y-2 text-sm">{lines.map((l) => <li key={l.index} className="flex justify-between gap-3"><span>{l.name} ({l.size}) × {l.qty}</span><span className="font-semibold">{inr(l.price * l.qty)}</span></li>)}</ul>
          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{inr(t.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Shipping (demo)</dt><dd>{t.shipping ? inr(t.shipping) : "Free"}</dd></div>
            <div className="flex justify-between text-lg font-bold text-forest"><dt>Total</dt><dd>{inr(t.total)}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
