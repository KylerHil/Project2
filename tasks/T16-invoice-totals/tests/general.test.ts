import { test } from "node:test";
import assert from "node:assert/strict";
import { invoiceTotals } from "./solution.ts";
import type { InvoiceLine, InvoiceTotals } from "./reference.ts";
// General tests only use lines whose tax is exact, or a single line per tax code, so that
// per-line and per-code rounding agree; the difference belongs to the key tests.
const RATES = Object.freeze({ STD: 2000, RED: 500, ZERO: 0, OLD: 1750 });
const L = (sku: string, quantity: number, unitPriceCents: number, taxCode: string): InvoiceLine =>
  Object.freeze({ sku, quantity, unitPriceCents, taxCode });
function run(lines: InvoiceLine[], rates: Readonly<Record<string, number>> = RATES): InvoiceTotals {
  const r = invoiceTotals(Object.freeze(lines), rates);
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  assert.equal(r.subtotalCents, sum(lines.map((l) => l.quantity * l.unitPriceCents)));
  assert.equal(r.taxCents, sum(Object.values(r.taxByCode)));
  assert.equal(r.totalCents, r.subtotalCents + r.taxCents);
  assert.deepEqual(Object.keys(r.taxByCode), [...new Set(lines.map((l) => l.taxCode))]);
  return r;
}

test("single line at the standard rate", () => {
  assert.deepEqual(run([L("BEAN-ESP-1KG", 12, 1850, "STD")]), { subtotalCents: 22200, taxCents: 4440, totalCents: 26640, taxByCode: { STD: 4440 } });
});
test("several lines with exact tax and mixed codes", () => {
  const r = run([L("BEAN-ESP-1KG", 2, 1250, "RED"), L("CUP-12OZ-1000", 1, 3000, "STD"), L("BEAN-FIL-1KG", 4, 1000, "RED")]);
  // RED: 2500*5% = 125, 4000*5% = 200; STD: 3000*20% = 600
  assert.deepEqual(r, { subtotalCents: 9500, taxCents: 925, totalCents: 10425, taxByCode: { RED: 325, STD: 600 } });
});
test("rounding half up on a single line", () => {
  assert.equal(run([L("A", 1, 1234, "STD")]).taxCents, 247); // 246.8
  assert.equal(run([L("A", 1, 1231, "STD")]).taxCents, 246); // 246.2
  assert.equal(run([L("A", 1, 1250, "RED")]).taxCents, 63); // 62.5
  assert.equal(run([L("A", 1, 10, "RED")]).taxCents, 1); // 0.5
  assert.equal(run([L("A", 1, 9, "RED")]).taxCents, 0); // 0.45
});
test("rounding with one line per code", () => {
  const r = run([L("A", 3, 333, "OLD"), L("B", 1, 1250, "RED"), L("C", 1, 1234, "STD")]);
  // OLD: 999*17.5% = 174.825 -> 175; RED: 62.5 -> 63; STD: 246.8 -> 247
  assert.deepEqual(r.taxByCode, { OLD: 175, RED: 63, STD: 247 });
  assert.equal(r.taxCents, 485);
});
test("zero-rated and free lines appear in the breakdown with 0", () => {
  const r = run([L("TRAIN-BARISTA", 1, 24000, "ZERO"), L("SAMPLE-ETH", 3, 0, "RED")]);
  assert.deepEqual(r, { subtotalCents: 24000, taxCents: 0, totalCents: 24000, taxByCode: { ZERO: 0, RED: 0 } });
});
test("unused rate codes are absent and breakdown follows first appearance", () => {
  const r = run([L("A", 1, 1000, "ZERO"), L("B", 1, 1000, "STD"), L("C", 1, 1000, "ZERO")]);
  assert.deepEqual(Object.keys(r.taxByCode), ["ZERO", "STD"]);
});
test("empty invoice", () => {
  assert.deepEqual(invoiceTotals([], {}), { subtotalCents: 0, taxCents: 0, totalCents: 0, taxByCode: {} });
});
test("unknown tax code throws with the code", () => {
  assert.throws(() => invoiceTotals([L("A", 1, 100, "STD2")], RATES), /STD2/);
  assert.throws(() => invoiceTotals([L("A", 1, 100, "std")], RATES), /std/);
  assert.throws(() => invoiceTotals([L("A", 1, 100, "toString")], RATES), /toString/);
  assert.throws(() => invoiceTotals([L("FREE", 1, 0, "NOPE")], RATES), /NOPE/);
});
test("invalid rates throw RangeError with the code, unused invalid rates are ignored", () => {
  assert.throws(() => invoiceTotals([L("A", 1, 100, "X")], { X: 12.5 }), (e: unknown) => e instanceof RangeError && /X/.test(e.message));
  assert.throws(() => invoiceTotals([L("A", 1, 100, "X")], { X: 10001 }), RangeError);
  assert.throws(() => invoiceTotals([L("A", 1, 100, "X")], { X: -1 }), RangeError);
  assert.equal(run([L("A", 1, 100, "STD")], { STD: 2000, BAD: 1.5 }).taxCents, 20);
  assert.equal(run([L("A", 1, 100, "ALL")], { ALL: 10000 }).taxCents, 100);
});
test("invalid quantities throw RangeError with the SKU", () => {
  for (const q of [0, -1, 0.5, NaN, Infinity]) {
    assert.throws(() => invoiceTotals([L("BEAN-ESP-1KG", q, 100, "STD")], RATES), (e: unknown) => e instanceof RangeError && /BEAN-ESP-1KG/.test(e.message));
  }
});
test("invalid unit prices throw RangeError with the SKU", () => {
  for (const p of [-1, 12.5, NaN]) {
    assert.throws(() => invoiceTotals([L("CUP-12OZ-1000", 1, p, "STD")], RATES), (e: unknown) => e instanceof RangeError && /CUP-12OZ-1000/.test(e.message));
  }
});
test("the first problem in line order is reported", () => {
  assert.throws(() => invoiceTotals([L("FIRST", 0, 100, "STD"), L("SECOND", 1, 100, "NOPE")], RATES), (e: unknown) => e instanceof RangeError && /FIRST/.test(e.message));
  assert.throws(() => invoiceTotals([L("FIRST", 1, 100, "NOPE"), L("SECOND", 0, 100, "STD")], RATES), /NOPE/);
});
test("large values and repeated SKUs are handled", () => {
  const r = run([L("MACHINE-2G", 3, 1250000, "STD"), L("CUP-12OZ-1000", 5000, 4, "STD"), L("CUP-12OZ-1000", 5000, 4, "STD")]);
  assert.deepEqual(r, { subtotalCents: 3790000, taxCents: 758000, totalCents: 4548000, taxByCode: { STD: 758000 } });
});
