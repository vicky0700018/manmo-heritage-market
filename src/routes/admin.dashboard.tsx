import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { LogoutIcon, TrashIcon } from "@/components/icons";
import { inr } from "@/data/pricing";
import { seo } from "@/data/seo";
import type { OrderStatus } from "@/data/types";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => seo("Admin Dashboard", "Demo admin dashboard."),
  component: Dashboard,
});

const STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled"];

function Dashboard() {
  const { hydrated, isAdmin, logout, db, update, toast } = useStore();
  const navigate = useNavigate();
  useEffect(() => { if (hydrated && !isAdmin) navigate({ to: "/admin/login" }); }, [hydrated, isAdmin, navigate]);
  if (!hydrated || !isAdmin) return <div className="grid min-h-screen place-items-center">Checking access…</div>;
  const revenue = db.orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + o.total, 0);
  const stats = [["Products", db.products.length], ["Orders", db.orders.length], ["Categories", db.categories.length], ["Customers", db.customers.length], ["Revenue (demo)", inr(revenue)]];
  return (
    <div className="min-h-screen bg-beige/50">
      <header className="flex items-center justify-between bg-forest px-6 py-4 text-primary-foreground">
        <span className="font-serif text-xl">Admin Dashboard</span>
        <div className="flex gap-3"><Link to="/" className="btn btn-outline !py-2">View site</Link><button onClick={() => { logout(); navigate({ to: "/admin/login" }); }} className="btn btn-accent !py-2"><LogoutIcon className="h-4 w-4" />Logout</button></div>
      </header>
      <main className="container-x py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{stats.map(([l, v]) => <div key={l} className="rounded-2xl bg-card p-5 shadow-soft"><p className="text-xs uppercase tracking-widest text-sage">{l}</p><p className="mt-2 text-2xl font-bold text-forest">{v}</p></div>)}</div>
        <h2 className="mt-10 text-2xl">Orders</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl bg-card shadow-soft">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-beige text-left"><tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Delete</th></tr></thead>
            <tbody>{db.orders.map((o) => (
              <tr key={o.id} className="border-t border-border">
                <td className="p-3 font-semibold">{o.id}</td><td className="p-3">{o.customer.name}</td><td className="p-3">{inr(o.total)}</td>
                <td className="p-3"><select aria-label="Order status" className="field !py-1" value={o.status} onChange={(e) => { const s = e.target.value as OrderStatus; update((d) => ({ ...d, orders: d.orders.map((x) => x.id === o.id ? { ...x, status: s } : x) })); toast("Status updated"); }}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></td>
                <td className="p-3"><button aria-label="Delete order" className="text-pickle" onClick={() => { if (confirm("Delete this demo order?")) { update((d) => ({ ...d, orders: d.orders.filter((x) => x.id !== o.id) })); toast("Order deleted"); } }}><TrashIcon /></button></td>
              </tr>))}</tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
