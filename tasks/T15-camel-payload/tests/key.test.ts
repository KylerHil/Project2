import { test } from "node:test";
import assert from "node:assert/strict";
import { toCamelPayload } from "./solution.ts";

test("top-level metadata contents keep their keys", () => {
  assert.deepEqual(toCamelPayload({ order_id: 1, metadata: { source_system: "pos", gift_wrap: true } }), {
    orderId: 1,
    metadata: { source_system: "pos", gift_wrap: true },
  });
});
test("metadata inside array elements", () => {
  assert.deepEqual(toCamelPayload({ line_items: [{ sku_code: "A", metadata: { warehouse_bin: "B12" } }] }), {
    lineItems: [{ skuCode: "A", metadata: { warehouse_bin: "B12" } }],
  });
});
test("nested structures inside metadata are untouched", () => {
  const meta = { custom_fields: { loyalty_tier: "gold" }, tag_list: [{ tag_name: "vip" }] };
  assert.deepEqual(toCamelPayload({ booking_ref: "X", metadata: meta }), {
    bookingRef: "X",
    metadata: { custom_fields: { loyalty_tier: "gold" }, tag_list: [{ tag_name: "vip" }] },
  });
});
test("metadata deep inside nested objects, siblings still converted", () => {
  assert.deepEqual(toCamelPayload({ customer_info: { first_name: "Ana", metadata: { crm_id: "7" }, last_name: "Li" } }), {
    customerInfo: { firstName: "Ana", metadata: { crm_id: "7" }, lastName: "Li" },
  });
});
