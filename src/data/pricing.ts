import type { SizeOption } from "./types";

// Demo shipping rule: free at or above the threshold, otherwise a flat fee.
export const FREE_SHIPPING_THRESHOLD = 999;
export const SHIPPING_FEE = 60;

export function cartTotals(lines: { price: number; qty: number }[]) {
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

export function discountPercent(price: number, original: number) {
  if (!original || original <= price) return 0;
  return Math.round(((original - price) / original) * 100);
}

/** Original price for a size, keeping the product's base discount ratio. */
export function sizeOriginal(sizePrice: number, basePrice: number, baseOriginal: number) {
  if (!basePrice || baseOriginal <= basePrice) return sizePrice;
  return Math.round((sizePrice * baseOriginal) / basePrice);
}

/** Parses "250 g=180, 500 g=340" into size options. */
export function parseSizes(text: string): SizeOption[] {
  return text
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [label = "", price = ""] = part.split("=");
      return { label: label.trim(), price: Number(price.trim()) };
    })
    .filter((s) => s.label && Number.isFinite(s.price) && s.price > 0);
}

export function sizesToText(sizes: SizeOption[]) {
  return sizes.map((s) => `${s.label}=${s.price}`).join(", ");
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
