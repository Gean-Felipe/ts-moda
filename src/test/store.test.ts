import { describe, it, expect } from "vitest";
import { addToCart, setQuantity, subtotal, filterProducts } from "@/data/store";
describe("Temporary demo cart", () => {
  it("adds selected colour and size", () => {
    expect(addToCart([], 7, "Sálvia", "M")).toEqual([
      { key: "7-Sálvia-M", productId: 7, color: "Sálvia", size: "M", quantity: 1 },
    ]);
  });
  it("merges identical variants but keeps different sizes separate", () => {
    const cart = addToCart(
      addToCart(addToCart([], 7, "Sálvia", "M"), 7, "Sálvia", "M"),
      7,
      "Sálvia",
      "G",
    );
    expect(cart).toHaveLength(2);
    expect(cart[0]?.quantity).toBe(2);
  });
  it("changes quantities and computes subtotal", () => {
    const cart = setQuantity(addToCart([], 7, "Sálvia", "M"), "7-Sálvia-M", 3);
    expect(subtotal(cart)).toBe(149.7);
  });
  it("removes an item without affecting other variants", () => {
    const cart = addToCart(addToCart([], 7, "Sálvia", "M"), 7, "Sálvia", "G");
    expect(setQuantity(cart, "7-Sálvia-M", 0).map((p) => p.size)).toEqual(["G"]);
  });
});
describe("Demo catalogue", () => {
  it("searches fictional products ignoring accents", () => {
    expect(filterProducts("tenis", "Todos", "featured", false, 200).map((p) => p.id)).toEqual([5]);
  });
  it("filters the female collection", () => {
    expect(filterProducts("", "Feminino", "featured", false, 200).map((p) => p.id)).toEqual([
      1, 4, 6,
    ]);
  });
  it("sorts products by ascending price", () => {
    expect(filterProducts("", "Todos", "price-asc", false, 200).map((p) => p.id)).toEqual([
      7, 3, 8, 2, 6, 4, 5, 1,
    ]);
  });
  it("applies the maximum price", () => {
    expect(filterProducts("", "Todos", "featured", false, 60).map((p) => p.id)).toEqual([7]);
  });
  it("filters promotions", () => {
    expect(filterProducts("", "Todos", "featured", true, 200).map((p) => p.id)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8,
    ]);
  });
});
