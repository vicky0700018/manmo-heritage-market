import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/store/store";
import { Brand } from "./Brand";
import { CartIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon, XIcon } from "./icons";

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/shop", label: "Shop" },
  { to: "/pickles", label: "Pickles" },
  { to: "/ayurvedic-products", label: "Ayurvedic Products" },
  { to: "/our-story", label: "Our Story" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function AnnouncementBar() {
  const { db } = useStore();
  const text = db.settings.announcement;
  return (
    <div className="overflow-hidden bg-forest py-2 text-xs font-medium tracking-wide text-primary-foreground">
      <div className="animate-marquee flex w-max gap-16 whitespace-nowrap">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} aria-hidden={i > 0}>✦ {text}</span>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const { cart, wishlist, isAdmin } = useStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const count = cart.reduce((s, c) => s + c.qty, 0);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate({ to: "/shop", search: q.trim() ? { q: q.trim() } : {} });
  };

  const iconBtn = "relative grid h-10 w-10 place-items-center rounded-full text-forest transition-colors hover:bg-beige";
  const badge = "absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-pickle px-1 text-[10px] font-bold text-primary-foreground";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-cream/90 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <div className="min-w-0 flex-1 lg:flex-none"><Brand /></div>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-full px-3 py-2 text-sm font-medium text-charcoal/80 transition-colors hover:text-forest" activeProps={{ className: "!text-forest bg-beige" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <button className={iconBtn} aria-label="Search products" onClick={() => setSearchOpen((v) => !v)}><SearchIcon /></button>
          <Link to="/wishlist" className={iconBtn} aria-label="Wishlist"><HeartIcon />{wishlist.length > 0 && <span className={badge}>{wishlist.length}</span>}</Link>
          <Link to="/cart" className={iconBtn} aria-label="Cart"><CartIcon />{count > 0 && <span className={badge}>{count}</span>}</Link>
          <Link to={isAdmin ? "/admin/dashboard" : "/admin/login"} className={`${iconBtn} hidden sm:grid`} aria-label="Account / Login"><UserIcon /></Link>
          <button className={`${iconBtn} xl:hidden`} aria-label="Open menu" onClick={() => setOpen(true)}><MenuIcon /></button>
        </div>
      </div>
      {searchOpen && (
        <form onSubmit={submit} className="animate-fade-up border-t border-border bg-cream">
          <div className="container-x flex gap-2 py-3">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pickles, powders, ingredients…" className="field" aria-label="Search" />
            <button className="btn btn-primary" type="submit">Search</button>
          </div>
        </form>
      )}
      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 xl:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-charcoal/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <aside className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-cream shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex items-center justify-between border-b border-border p-5">
            <span className="font-serif text-lg text-forest">Menu</span>
            <button className={iconBtn} aria-label="Close menu" onClick={() => setOpen(false)}><XIcon /></button>
          </div>
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4" aria-label="Mobile">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }} className="rounded-xl px-4 py-3 font-serif text-lg text-charcoal transition-colors hover:bg-beige" activeProps={{ className: "!bg-forest !text-primary-foreground" }}>
                {n.label}
              </Link>
            ))}
            <div className="my-3 border-t border-border" />
            <Link to="/wishlist" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-charcoal hover:bg-beige">Wishlist ({wishlist.length})</Link>
            <Link to="/cart" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-charcoal hover:bg-beige">Cart ({count})</Link>
            <Link to={isAdmin ? "/admin/dashboard" : "/admin/login"} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-charcoal hover:bg-beige">Account / Login</Link>
          </nav>
        </aside>
      </div>
    </header>
  );
}
