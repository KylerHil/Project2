import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateDelivery } from "./solution.ts";
import type { Order } from "./reference.ts";
// April 2026: Wed 1, Mon 6, Wed 15, Thu 16, Fri 17, Mon 20, Tue 21.
const order = (p: Partial<Order>): Order => ({
  id: "FB-1", orderDate: "2026-04-15", orderMinute: 600, serviceLevel: "standard", zone: 1, giftWrap: false, holidays: [], ...p,
});

test("an order at exactly 15:00 is handled as the next business day's order", () => {
  // Mon 13th 15:00 -> placed Tue 14th, standard zone 1 (2 days): Wed 15, Thu 16.
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-13", orderMinute: 900 })), "2026-04-16");
});
test("one minute before the cut-off keeps the order date", () => {
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-13", orderMinute: 899 })), "2026-04-15");
});
test("a late Friday order moves to Monday", () => {
  // Fri 17th 16:30 -> placed Mon 20th, express zone 2 (1 day): Tue 21st.
  assert.equal(estimateDelivery(order({ orderDate: "2026-04-17", orderMinute: 990, serviceLevel: "express", zone: 2 })), "2026-04-21");
});
test("a late order before a holiday skips the holiday", () => {
  // Thu 16th 23:59, Fri 17th holiday -> placed Mon 20th; gift wrap ships Tue 21st; economy zone 1 (4): Wed, Thu, Fri, Mon 27th.
  const o = order({ orderDate: "2026-04-16", orderMinute: 1439, serviceLevel: "economy", giftWrap: true, holidays: ["2026-04-17"] });
  assert.equal(estimateDelivery(o), "2026-04-27");
});
test("a late order on New Year's Eve starts in the new year", () => {
  // Thu 2026-12-31 15:30 -> next business day after Thu 31st is Mon 2027-01-04 (Fri 1st is a holiday); standard zone 3 (4): Tue, Wed, Thu, Fri 8th.
  const o = order({ orderDate: "2026-12-31", orderMinute: 930, zone: 3, holidays: ["2027-01-01", "2026-12-25"] });
  assert.equal(estimateDelivery(o), "2027-01-08");
});
