import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateDelivery } from "./solution.ts";
import type { Order } from "./reference.ts";
// General tests only use order minutes before 15:00; the cut-off belongs to the key tests.
// April 2026: Wed 1, Fri 3, Mon 6, Wed 15, Thu 16, Fri 17, Sat 18, Sun 19, Mon 20, Thu 30.
const order = (p: Partial<Order>): Order => ({
  id: "FB-1", orderDate: "2026-04-15", orderMinute: 600, serviceLevel: "standard", zone: 1, giftWrap: false, holidays: [], ...p,
});

test("standard zone 1 on a Wednesday", () => {
  assert.equal(estimateDelivery(order({})), "2026-04-17");
});
test("standard zone 2 skips the weekend", () => {
  assert.equal(estimateDelivery(order({ zone: 2 })), "2026-04-20");
});
test("transit table for economy and express", () => {
  assert.equal(estimateDelivery(order({ serviceLevel: "economy", zone: 1 })), "2026-04-21");
  assert.equal(estimateDelivery(order({ serviceLevel: "economy", zone: 2 })), "2026-04-23");
  assert.equal(estimateDelivery(order({ serviceLevel: "economy", zone: 3 })), "2026-04-27");
  assert.equal(estimateDelivery(order({ serviceLevel: "express", zone: 1 })), "2026-04-16");
  assert.equal(estimateDelivery(order({ serviceLevel: "standard", zone: 3 })), "2026-04-21");
});
test("express to zone 3 uses standard zone 3 transit", () => {
  assert.equal(estimateDelivery(order({ serviceLevel: "express", zone: 3 })), "2026-04-21");
});
test("weekend orders are processed on Monday", () => {
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-18", orderMinute: 60, serviceLevel: "express" })), "2026-04-21");
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-19", orderMinute: 0, serviceLevel: "express" })), "2026-04-21");
});
test("an order on a holiday waits for the next business day", () => {
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-20", serviceLevel: "express", holidays: ["2026-04-20"] })), "2026-04-22");
});
test("gift wrap adds one business day before shipping", () => {
  assert.equal(estimateDelivery(order({ giftWrap: true })), "2026-04-20");
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-17", giftWrap: true, serviceLevel: "express" })), "2026-04-21");
});
test("holidays during transit are skipped", () => {
  assert.equal(estimateDelivery(order({ holidays: ["2026-04-16"] })), "2026-04-20");
});
test("unsorted, duplicated and weekend holidays", () => {
  const holidays = ["2026-04-18", "2026-04-17", "2025-12-25", "2026-04-17", "2026-04-16"];
  assert.equal(estimateDelivery(order({ holidays })), "2026-04-21");
});
test("month and year boundaries", () => {
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-30", zone: 2 })), "2026-05-05");
  assert.equal(estimateDelivery(order({ orderDate: "2026-12-30", holidays: ["2026-12-31", "2027-01-01"] })), "2027-01-05");
});
test("leap day is a normal business day", () => {
  // 2028-02-28 is a Monday.
  assert.equal(estimateDelivery(order({ orderDate: "2028-02-28", serviceLevel: "express" })), "2028-02-29");
});
test("does not mutate a frozen order and is deterministic", () => {
  const o = Object.freeze(order({ holidays: Object.freeze(["2026-04-16"]) }));
  assert.equal(estimateDelivery(o), "2026-04-20");
  assert.equal(estimateDelivery(o), "2026-04-20");
});
