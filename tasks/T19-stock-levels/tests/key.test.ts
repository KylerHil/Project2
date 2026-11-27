import { test } from "node:test";
import assert from "node:assert/strict";
import { stockLevels } from "./solution.ts";
import type { Movement } from "./reference.ts";
let n = 0;
const base = () => ({ id: `k${++n}`, date: "2026-08-17", status: "posted" as const, sku: "TG-PADDLE", quantity: 1 });
const receipt = (p: Partial<Extract<Movement, { kind: "receipt" }>> = {}): Movement => ({ ...base(), kind: "receipt", warehouse: "SLC-2", ...p });
const shipment = (p: Partial<Extract<Movement, { kind: "shipment" }>> = {}): Movement => ({ ...base(), kind: "shipment", warehouse: "SLC-2", ...p });
const ret = (p: Partial<Extract<Movement, { kind: "return" }>> = {}): Movement => ({ ...base(), kind: "return", warehouse: "SLC-2", condition: "resellable", ...p });

test("a damaged return leaves existing stock unchanged", () => {
  assert.deepEqual(stockLevels([receipt({ quantity: 10 }), ret({ condition: "damaged", quantity: 3 })]), { "SLC-2": { "TG-PADDLE": 10 } });
});
test("only damaged returns produce no entries", () => {
  assert.deepEqual(stockLevels([ret({ condition: "damaged", quantity: 2 }), ret({ condition: "damaged", sku: "TG-HELMET", quantity: 1 })]), {});
});
test("resellable and damaged returns of the same SKU", () => {
  assert.deepEqual(stockLevels([ret({ quantity: 2 }), ret({ condition: "damaged", quantity: 5 })]), { "SLC-2": { "TG-PADDLE": 2 } });
});
test("a damaged return does not offset a shipment", () => {
  const result = stockLevels([receipt({ quantity: 4 }), shipment({ quantity: 4 }), ret({ condition: "damaged", quantity: 4 })]);
  assert.deepEqual(result, {});
  assert.deepEqual(stockLevels([shipment({ quantity: 3 }), ret({ condition: "damaged", quantity: 1 })]), { "SLC-2": { "TG-PADDLE": -3 } });
});
test("a damaged return in another warehouse creates no warehouse entry", () => {
  const result = stockLevels([receipt({ quantity: 6 }), ret({ warehouse: "BOI-1", condition: "damaged", quantity: 2 })]);
  assert.deepEqual(result, { "SLC-2": { "TG-PADDLE": 6 } });
});
