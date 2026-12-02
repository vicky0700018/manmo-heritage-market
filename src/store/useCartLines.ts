import { useStore } from "./store";

export function useCartLines() {
  const { cart, db } = useStore();
  return cart.flatMap((c, index) => {
    const p = db.products.find((x) => x.id === c.productId);
    if (!p) return [];
    const size = p.sizes.find((s) => s.label === c.size);
    return [{ index, productId: p.id, name: p.name, image: p.image, size: c.size, qty: c.qty, price: size?.price ?? p.price }];
  });
}
