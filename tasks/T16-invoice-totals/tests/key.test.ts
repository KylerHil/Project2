import { test } from "node:test";
import assert from "node:assert/strict";
import { invoiceTotals } from "./solution.ts";
import type { InvoiceLine } from "./reference.ts";
const RATES = Object.freeze({ STD: 2000, RED: 500, ZERO: 0 });
const L = (sku: string, quantity: number, unitPriceCents: number, taxCode: string): InvoiceLine => ({ sku, quantity, unitPriceCents, taxCode });

test("two half-cent lines each round up", () => {
  // 62.5 -> 63 per line; a single rounding of 125.0 would give 125
  assert.deepEqual(invoiceTotals([L("A", 1, 1250, "RED"), L("B", 1, 1250, "RED")], RATES), {
    subtotalCents: 2500, taxCents: 126, totalCents: 2626, taxByCode: { RED: 126 },
  });
});
test("fractions that round up accumulate", () => {
  // 246.8 -> 247 per line, three lines = 741; 740.4 on the sum would give 740
  assert.equal(invoiceTotals([L("A", 1, 1234, "STD"), L("B", 1, 1234, "STD"), L("C", 1, 1234, "STD")], RATES).taxCents, 741);
});
test("fractions that round down accumulate", () => {
  // 240.4 -> 240 per line, three lines = 720; 721.2 on the sum would give 721
  const r = invoiceTotals([L("A", 1, 1202, "STD"), L("B", 1, 1202, "STD"), L("C", 1, 1202, "STD")], RATES);
  assert.equal(r.taxCents, 720);
  assert.equal(r.totalCents, 3606 + 720);
});
test("breakdown per code uses per-line rounding with mixed codes", () => {
  const r = invoiceTotals([L("A", 1, 10, "RED"), L("B", 1, 1000, "STD"), L("C", 1, 10, "RED"), L("D", 1, 10, "RED")], RATES);
  // RED: 0.5 -> 1 per line, three lines = 3 (not 1.5 -> 2); STD: 200
  assert.deepEqual(r.taxByCode, { RED: 3, STD: 200 });
  assert.equal(r.taxCents, 203);
});
test("quantity applies within a line before rounding", () => {
  // one line of 3 x 1234 = 3702 -> 740.4 -> 740; plus a separate line of 1234 -> 247
  assert.equal(invoiceTotals([L("A", 3, 1234, "STD"), L("B", 1, 1234, "STD")], RATES).taxCents, 987);
});
