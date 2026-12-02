import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { seed } from "@/data/seed";
import type { CartItem, DB, Product } from "@/data/types";

export const ADMIN_EMAIL = "admin@manmohome.com";
export const ADMIN_PASSWORD = "Manmohome@#2007";

const K = { db: "manmo_db_v1", cart: "manmo_cart_v1", wish: "manmo_wishlist_v1", admin: "manmo_admin_session" };

type Toast = { id: number; text: string; kind: "success" | "error" };
type Ctx = {
  hydrated: boolean;
  db: DB;
  update: (fn: (d: DB) => DB) => void;
  resetDemo: () => void;
  cart: CartItem[];
  addToCart: (productId: string, size: string, qty?: number) => void;
  setQty: (index: number, qty: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isAdmin: boolean;
  login: (email: string, password: string, remember: boolean) => boolean;
  logout: () => void;
  toast: (text: string, kind?: "success" | "error") => void;
  toasts: Toast[];
  product: (id: string) => Product | undefined;
};

const StoreCtx = createContext<Ctx | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [db, setDb] = useState<DB>(seed);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const tid = useRef(0);

  const toast = useCallback((text: string, kind: "success" | "error" = "success") => {
    const id = ++tid.current;
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  useEffect(() => {
    const stored = read<Partial<DB>>(K.db, {});
    setDb({ ...seed, ...stored, content: { ...seed.content, ...stored.content }, settings: { ...seed.settings, ...stored.settings } });
    setCart(read<CartItem[]>(K.cart, []));
    setWishlist(read<string[]>(K.wish, []));
    setIsAdmin(localStorage.getItem(K.admin) === "1" || sessionStorage.getItem(K.admin) === "1");
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(K.db, JSON.stringify(db));
    } catch {
      toast("Browser storage is full – try a smaller image.", "error");
    }
  }, [db, hydrated, toast]);
  useEffect(() => {
    if (hydrated) localStorage.setItem(K.cart, JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) localStorage.setItem(K.wish, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const value: Ctx = {
    hydrated,
    db,
    update: (fn) => setDb((d) => fn(d)),
    resetDemo: () => setDb(seed),
    cart,
    addToCart: (productId, size, qty = 1) =>
      setCart((c) => {
        const i = c.findIndex((x) => x.productId === productId && x.size === size);
        if (i === -1) return [...c, { productId, size, qty }];
        return c.map((x, j) => (j === i ? { ...x, qty: Math.min(99, x.qty + qty) } : x));
      }),
    setQty: (index, qty) => setCart((c) => c.map((x, j) => (j === index ? { ...x, qty: Math.max(1, Math.min(99, qty)) } : x))),
    removeFromCart: (index) => setCart((c) => c.filter((_, j) => j !== index)),
    clearCart: () => setCart([]),
    wishlist,
    toggleWishlist: (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    isAdmin,
    login: (email, password, remember) => {
      if (email.trim().toLowerCase() !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) return false;
      (remember ? localStorage : sessionStorage).setItem(K.admin, "1");
      setIsAdmin(true);
      return true;
    },
    logout: () => {
      localStorage.removeItem(K.admin);
      sessionStorage.removeItem(K.admin);
      setIsAdmin(false);
    },
    toast,
    toasts,
    product: (id) => db.products.find((p) => p.id === id),
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed left-1/2 top-4 z-[100] flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`animate-fade-up rounded-full px-5 py-2.5 text-sm font-medium shadow-lg ${t.kind === "error" ? "bg-pickle text-primary-foreground" : "bg-forest text-primary-foreground"}`}>
          {t.text}
        </div>
      ))}
    </div>
  );
}
