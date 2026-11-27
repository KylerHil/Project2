import { test } from "node:test";
import assert from "node:assert/strict";
import { toCamelPayload } from "./solution.ts";

// General tests never use a key named "metadata"; that belongs to the key tests.
function deepFreeze<T>(o: T): T {
  if (o !== null && typeof o === "object" && !(o instanceof Date)) {
    for (const v of Object.values(o)) deepFreeze(v);
    Object.freeze(o);
  }
  return o;
}
const conv = (p: unknown) => toCamelPayload(deepFreeze(p));
const key = (k: string) => Object.keys(conv({ [k]: 1 }) as object)[0];

test("basic snake_case keys", () => {
  assert.deepEqual(conv({ departure_time: "09:30", return_trip_date: "2025-06-01" }), { departureTime: "09:30", returnTripDate: "2025-06-01" });
});
test("digits after underscores", () => {
  assert.equal(key("address_line_2"), "addressLine2");
  assert.equal(key("fare_2024_q1"), "fare2024Q1");
});
test("existing case is kept and no acronym handling", () => {
  assert.equal(key("HTTP_status"), "HTTPStatus");
  assert.equal(key("bookingRef"), "bookingRef");
  assert.equal(key("api_url"), "apiUrl");
  assert.equal(key("ID"), "ID");
});
test("unusual keys", () => {
  assert.equal(key("_version"), "_version");
  assert.equal(key("_last_modified"), "_lastModified");
  assert.equal(key("__type_name"), "__typeName");
  assert.equal(key("class_"), "class_");
  assert.equal(key("legacy__code"), "legacy_Code");
  assert.equal(key("seat_A"), "seat_A");
  assert.equal(key("seat-map"), "seat-map");
  assert.equal(key("___"), "___");
  assert.equal(key(""), "");
});
test("nested objects and arrays are converted", () => {
  assert.deepEqual(conv({ journey_legs: [{ from_station: "A", seat_numbers: [12, 13] }, { from_station: "B", seat_numbers: [] }], grid: [[{ cell_id: 1 }]] }), {
    journeyLegs: [{ fromStation: "A", seatNumbers: [12, 13] }, { fromStation: "B", seatNumbers: [] }],
    grid: [[{ cellId: 1 }]],
  });
});
test("values are never changed", () => {
  assert.deepEqual(conv({ booking_status: "in_transit", fare_class: "FERRY_STANDARD", price_minor: 4250, is_paid: false, notes_text: null, when_at: "2025-06-01T09:30:00Z" }), {
    bookingStatus: "in_transit", fareClass: "FERRY_STANDARD", priceMinor: 4250, isPaid: false, notesText: null, whenAt: "2025-06-01T09:30:00Z",
  });
});
test("top-level primitives and arrays", () => {
  assert.equal(conv("ok"), "ok");
  assert.equal(conv(0), 0);
  assert.equal(conv(false), false);
  assert.equal(conv(null), null);
  assert.deepEqual(conv([{ booking_ref: "FW-TEST-001" }, 3]), [{ bookingRef: "FW-TEST-001" }, 3]);
});
test("non-plain objects are passed through by reference", () => {
  const d = new Date(0);
  const m = new Map([["some_key", 1]]);
  const r = toCamelPayload({ created_at: d, lookup_map: m }) as Record<string, unknown>;
  assert.equal(r["createdAt"], d);
  assert.equal(r["lookupMap"], m);
});
test("null-prototype objects are converted", () => {
  const o = Object.create(null) as Record<string, unknown>;
  o["seat_class"] = "first";
  assert.deepEqual({ ...(toCamelPayload(o) as object) }, { seatClass: "first" });
});
test("collisions throw with the converted key", () => {
  assert.throws(() => conv({ booking_ref: "A", bookingRef: "B" }), /bookingRef/);
  assert.throws(() => conv({ outer_obj: { seat_1: 1, seat1: 2 } }), /seat1/);
});
test("same converted key in different objects is fine", () => {
  assert.deepEqual(conv([{ seat_no: 1 }, { seat_no: 2, child_obj: { seat_no: 3 } }]), [{ seatNo: 1 }, { seatNo: 2, childObj: { seatNo: 3 } }]);
});
test("property order is preserved", () => {
  const r = conv({ zeta_field: 1, alpha_field: 2, _version: 3, mid_field: 4 }) as object;
  assert.deepEqual(Object.keys(r), ["zetaField", "alphaField", "_version", "midField"]);
});
test("results are new objects and arrays; input is untouched", () => {
  const input = deepFreeze({ list_items: [1, 2], inner_obj: { a: 1 } });
  const r = toCamelPayload(input) as { listItems: number[]; innerObj: object };
  assert.notEqual(r.listItems, input.list_items);
  assert.notEqual(r.innerObj, input.inner_obj);
  assert.deepEqual(input, { list_items: [1, 2], inner_obj: { a: 1 } });
  assert.equal(Object.isFrozen(r), false);
});
