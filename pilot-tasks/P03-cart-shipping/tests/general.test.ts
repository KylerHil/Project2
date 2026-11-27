import { test } from "node:test";
import assert from "node:assert/strict";
import { cartTotal } from "./solution.ts";
import type { Cart, CartLine, DiscountCode } from "./reference.ts";
const line = (unitPriceCents: number, quantity = 1, sku = "SKU-1"): CartLine => ({ sku, unitPriceCents, quantity });
const fixed = (amount: number, code = "FIX"): DiscountCode => ({ code, kind: "fixed", amount });
const pct = (amount: number, code = "PCT"): DiscountCode => ({ code, kind: "percent", amount });
const cart = (lines: CartLine[], discountCodes: DiscountCode[] = [], shippingMethod: Cart["shippingMethod"] = "standard"): Cart => ({
  lines,
  discountCodes,
  shippingMethod,
});

// General tests never use standard shipping with a subtotal of 5000 cents or more;
// the free-shipping threshold belongs to the key tests.
test("subtotal sums unit price times quantity", () => {
  assert.deepEqual(cartTotal(cart([line(1250, 3, "POT"), line(899, 1, "CAN")])), {
    subtotalCents: 4649,
    discountCents: 0,
    shippingCents: 599,
    totalCents: 5248,
  });
});
test("empty cart costs nothing with either method", () => {
  const zero = { subtotalCents: 0, discountCents: 0, shippingCents: 0, totalCents: 0 };
  assert.deepEqual(cartTotal(cart([])), zero);
  assert.deepEqual(cartTotal(cart([], [], "express")), zero);
  assert.deepEqual(cartTotal(cart([line(1500, 0)], [], "express")), zero);
});
test("free items still pay shipping", () => {
  assert.deepEqual(cartTotal(cart([line(0, 2)])), { subtotalCents: 0, discountCents: 0, shippingCents: 599, totalCents: 599 });
});
test("express shipping rate", () => {
  assert.deepEqual(cartTotal(cart([line(2000)], [], "express")), {
    subtotalCents: 2000,
    discountCents: 0,
    shippingCents: 1499,
    totalCents: 3499,
  });
});
test("fixed code subtracts its amount", () => {
  assert.deepEqual(cartTotal(cart([line(3000)], [fixed(500)])), {
    subtotalCents: 3000,
    discountCents: 500,
    shippingCents: 599,
    totalCents: 3099,
  });
});
test("percent code rounds to the nearest cent", () => {
  assert.equal(cartTotal(cart([line(2999)], [pct(10)])).discountCents, 300);
  assert.equal(cartTotal(cart([line(2994)], [pct(10)])).discountCents, 299);
});
test("percent code rounds exact halves up", () => {
  assert.equal(cartTotal(cart([line(1005)], [pct(10)])).discountCents, 101);
});
test("percent codes are additive on the subtotal", () => {
  assert.deepEqual(cartTotal(cart([line(4000)], [pct(10, "A"), pct(10, "B")])), {
    subtotalCents: 4000,
    discountCents: 800,
    shippingCents: 599,
    totalCents: 3799,
  });
  assert.equal(cartTotal(cart([line(4000)], [fixed(500, "F"), pct(10, "P")])).discountCents, 900);
});
test("repeated codes count once, case-insensitively, first occurrence wins", () => {
  assert.equal(cartTotal(cart([line(4000)], [pct(10, "SPRING10"), pct(10, "spring10")])).discountCents, 400);
  assert.equal(cartTotal(cart([line(4000)], [fixed(300, "Welcome"), fixed(900, "WELCOME")])).discountCents, 300);
});
test("discount is limited to the subtotal and never reduces shipping", () => {
  assert.deepEqual(cartTotal(cart([line(1500)], [fixed(2000)])), {
    subtotalCents: 1500,
    discountCents: 1500,
    shippingCents: 599,
    totalCents: 599,
  });
  assert.deepEqual(cartTotal(cart([line(1000)], [fixed(800, "A"), fixed(800, "B")], "express")), {
    subtotalCents: 1000,
    discountCents: 1000,
    shippingCents: 1499,
    totalCents: 1499,
  });
});
test("large express cart with codes", () => {
  assert.deepEqual(cartTotal(cart([line(4000, 2), line(1250, 1, "B")], [pct(15)], "express")), {
    subtotalCents: 9250,
    discountCents: 1388,
    shippingCents: 1499,
    totalCents: 9361,
  });
});
test("does not mutate a frozen cart", () => {
  const frozen: Cart = Object.freeze({
    lines: Object.freeze([Object.freeze(line(1000, 2))]),
    discountCodes: Object.freeze([Object.freeze(pct(10, "A")), Object.freeze(pct(10, "a"))]),
    shippingMethod: "standard",
  });
  assert.deepEqual(cartTotal(frozen), { subtotalCents: 2000, discountCents: 200, shippingCents: 599, totalCents: 2399 });
});
