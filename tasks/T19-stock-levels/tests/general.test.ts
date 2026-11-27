import { test } from "node:test";
import assert from "node:assert/strict";
import { stockLevels } from "./solution.ts";
import type { Movement } from "./reference.ts";
// General tests only use resellable returns; damaged returns belong to the key tests.
let n = 0;
const base = () => ({ id: `m${++n}`, date: "2026-03-02", status: "posted" as const, sku: "TG-TENT", quantity: 1 });
const receipt = (p: Partial<Extract<Movement, { kind: "receipt" }>> = {}): Movement => ({ ...base(), kind: "receipt", warehouse: "DEN-1", ...p });
const shipment = (p: Partial<Extract<Movement, { kind: "shipment" }>> = {}): Movement => ({ ...base(), kind: "shipment", warehouse: "DEN-1", ...p });
const transfer = (p: Partial<Extract<Movement, { kind: "transfer" }>> = {}): Movement => ({ ...base(), kind: "transfer", from: "DEN-1", to: "SLC-2", ...p });
const ret = (p: Partial<Extract<Movement, { kind: "return" }>> = {}): Movement => ({ ...base(), kind: "return", warehouse: "DEN-1", condition: "resellable", ...p });

test("empty input gives an empty object", () => {
  assert.deepEqual(stockLevels([]), {});
});
test("receipts are summed per warehouse and SKU", () => {
  const result = stockLevels([
    receipt({ quantity: 5 }),
    receipt({ quantity: 7 }),
    receipt({ sku: "TG-STOVE", quantity: 2 }),
    receipt({ warehouse: "SLC-2", quantity: 4 }),
  ]);
  assert.deepEqual(result, { "DEN-1": { "TG-TENT": 12, "TG-STOVE": 2 }, "SLC-2": { "TG-TENT": 4 } });
});
test("shipments decrease stock", () => {
  assert.deepEqual(stockLevels([receipt({ quantity: 10 }), shipment({ quantity: 3 })]), { "DEN-1": { "TG-TENT": 7 } });
});
test("negative stock is reported as is", () => {
  assert.deepEqual(stockLevels([shipment({ warehouse: "BOI-1", sku: "TG-STOVE", quantity: 3 })]), { "BOI-1": { "TG-STOVE": -3 } });
});
test("zero entries and empty warehouses are omitted", () => {
  const result = stockLevels([
    receipt({ quantity: 4 }),
    shipment({ quantity: 4 }),
    receipt({ sku: "TG-STOVE", quantity: 2 }),
    receipt({ warehouse: "SLC-2", quantity: 6 }),
    shipment({ warehouse: "SLC-2", quantity: 6 }),
  ]);
  assert.deepEqual(result, { "DEN-1": { "TG-STOVE": 2 } });
});
test("transfers move stock between warehouses", () => {
  const result = stockLevels([receipt({ quantity: 10 }), transfer({ quantity: 4 })]);
  assert.deepEqual(result, { "DEN-1": { "TG-TENT": 6 }, "SLC-2": { "TG-TENT": 4 } });
});
test("transfer from a warehouse without stock goes negative there", () => {
  assert.deepEqual(stockLevels([transfer({ from: "BOI-1", to: "DEN-1", quantity: 2 })]), {
    "BOI-1": { "TG-TENT": -2 },
    "DEN-1": { "TG-TENT": 2 },
  });
});
test("same-warehouse transfer has no effect", () => {
  assert.deepEqual(stockLevels([receipt({ quantity: 5 }), transfer({ from: "DEN-1", to: "DEN-1", quantity: 3 })]), { "DEN-1": { "TG-TENT": 5 } });
  assert.deepEqual(stockLevels([transfer({ from: "SLC-2", to: "SLC-2", quantity: 3 })]), {});
});
test("voided movements are ignored", () => {
  const result = stockLevels([
    receipt({ quantity: 8 }),
    receipt({ quantity: 8, status: "voided" }),
    shipment({ quantity: 2, status: "voided" }),
    transfer({ quantity: 3, status: "voided" }),
    ret({ quantity: 1, status: "voided" }),
  ]);
  assert.deepEqual(result, { "DEN-1": { "TG-TENT": 8 } });
});
test("movements with invalid quantities are skipped", () => {
  const result = stockLevels([
    receipt({ quantity: 5 }),
    receipt({ quantity: 0 }),
    receipt({ quantity: 2.5 }),
    shipment({ quantity: -3 }),
    receipt({ quantity: Number.NaN }),
    transfer({ quantity: 1.5 }),
    receipt({ warehouse: "SLC-2", quantity: Number.POSITIVE_INFINITY }),
  ]);
  assert.deepEqual(result, { "DEN-1": { "TG-TENT": 5 } });
});
test("SKUs are trimmed and uppercased, warehouse codes are exact", () => {
  const result = stockLevels([
    receipt({ sku: "tg-tent", quantity: 1 }),
    receipt({ sku: "  TG-TENT", quantity: 2 }),
    receipt({ sku: "Tg-Tent  ", quantity: 3 }),
    receipt({ warehouse: "den-1", sku: "TG-TENT", quantity: 4 }),
  ]);
  assert.deepEqual(result, { "DEN-1": { "TG-TENT": 6 }, "den-1": { "TG-TENT": 4 } });
});
test("resellable returns add to the receiving warehouse", () => {
  const result = stockLevels([receipt({ quantity: 3 }), shipment({ quantity: 3 }), ret({ warehouse: "SLC-2", sku: " tg-tent ", quantity: 2 })]);
  assert.deepEqual(result, { "SLC-2": { "TG-TENT": 2 } });
});
test("result does not depend on input order", () => {
  const list = [receipt({ quantity: 5 }), shipment({ quantity: 7 }), transfer({ quantity: 2 }), ret({ quantity: 1 }), receipt({ sku: "TG-STOVE", quantity: 3 })];
  const expected = { "DEN-1": { "TG-TENT": -3, "TG-STOVE": 3 }, "SLC-2": { "TG-TENT": 2 } };
  assert.deepEqual(stockLevels(list), expected);
  assert.deepEqual(stockLevels([...list].reverse()), expected);
  assert.deepEqual(stockLevels([list[2]!, list[0]!, list[4]!, list[1]!, list[3]!]), expected);
});
test("does not mutate frozen input", () => {
  const list = Object.freeze([Object.freeze(receipt({ sku: " tg-tent", quantity: 4 })), Object.freeze(transfer({ quantity: 1 }))]);
  assert.deepEqual(stockLevels(list), { "DEN-1": { "TG-TENT": 3 }, "SLC-2": { "TG-TENT": 1 } });
  assert.equal(list[0]!.sku, " tg-tent");
});
