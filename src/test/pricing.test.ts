import { cartTotals, discountPercent, parseSizes } from "@/data/pricing";

describe("demo pricing", () => {
  it("charges flat shipping below the free threshold", () => {
    expect(cartTotals([{ price: 180, qty: 2 }])).toEqual({ subtotal: 360, shipping: 60, total: 420 });
  });
  it("ships free at or above ₹999", () => {
    expect(cartTotals([{ price: 333, qty: 3 }]).shipping).toBe(0);
  });
  it("has no shipping for an empty cart", () => {
    expect(cartTotals([]).total).toBe(0);
  });
  it("computes discount percent", () => {
    expect(discountPercent(180, 220)).toBe(18);
    expect(discountPercent(200, 150)).toBe(0);
  });
  it("parses size text and drops invalid parts", () => {
    expect(parseSizes("250 g=180, 500 g=340, bad")).toEqual([
      { label: "250 g", price: 180 },
      { label: "500 g", price: 340 },
    ]);
  });
});
