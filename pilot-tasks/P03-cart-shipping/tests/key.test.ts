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

test("fixed code bringing goods below the threshold keeps free shipping", () => {
  assert.deepEqual(cartTotal(cart([line(5600)], [fixed(1000)])), {
    subtotalCents: 5600,
    discountCents: 1000,
    shippingCents: 0,
    totalCents: 4600,
  });
});
test("subtotal of exactly 5000 with a percent code ships free", () => {
  assert.deepEqual(cartTotal(cart([line(2500, 2)], [pct(10)])), {
    subtotalCents: 5000,
    discountCents: 500,
    shippingCents: 0,
    totalCents: 4500,
  });
});
test("goods fully discounted still ship free when the subtotal qualifies", () => {
  assert.deepEqual(cartTotal(cart([line(6000)], [pct(100)])), {
    subtotalCents: 6000,
    discountCents: 6000,
    shippingCents: 0,
    totalCents: 0,
  });
});
test("subtotal just below the threshold pays standard shipping", () => {
  assert.deepEqual(cartTotal(cart([line(4999)])), {
    subtotalCents: 4999,
    discountCents: 0,
    shippingCents: 599,
    totalCents: 5598,
  });
});
test("express is charged even above the threshold", () => {
  assert.deepEqual(cartTotal(cart([line(3000, 2)], [fixed(500)], "express")), {
    subtotalCents: 6000,
    discountCents: 500,
    shippingCents: 1499,
    totalCents: 6999,
  });
});
