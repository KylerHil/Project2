import { test } from "node:test";
import assert from "node:assert/strict";
import { validateAddress } from "./solution.ts";
import type { Address } from "./reference.ts";
// General tests never send express shipments to post office boxes; that belongs to the key tests.
const us: Address = {
  recipient: "Dana Whitlock",
  line1: "418 Juniper Street",
  line2: "Apt 3B",
  city: "Provo",
  region: "UT",
  postalCode: "84601",
  country: "US",
  phone: "+1 801 555 0142",
};
const de: Address = {
  recipient: "Jonas Keller",
  line1: "Hafenstrasse 12",
  line2: "",
  city: "Hamburg",
  region: "",
  postalCode: "20457",
  country: "DE",
  phone: "",
};
const at = (p: Partial<Address>, base: Address = us): Address => ({ ...base, ...p });

test("a complete address is valid for every available method", () => {
  assert.deepEqual(validateAddress(us, "standard"), []);
  assert.deepEqual(validateAddress(us, "express"), []);
  assert.deepEqual(validateAddress(us, "economy"), []);
  assert.deepEqual(validateAddress(de, "standard"), []);
});
test("required fields are reported, whitespace-only counts as empty", () => {
  assert.deepEqual(validateAddress(at({ recipient: "   ", city: "" }), "standard"), [
    { field: "recipient", code: "REQUIRED" },
    { field: "city", code: "REQUIRED" },
  ]);
  assert.deepEqual(validateAddress(at({ line1: "", postalCode: " " }), "standard"), [
    { field: "line1", code: "REQUIRED" },
    { field: "postalCode", code: "REQUIRED" },
  ]);
});
test("values are trimmed before checking", () => {
  assert.deepEqual(validateAddress(at({ postalCode: " 84601 ", region: "UT ", country: " US" }), "standard"), []);
});
test("length limits apply to trimmed values", () => {
  assert.deepEqual(validateAddress(at({ line1: "x".repeat(35), line2: "y".repeat(36) }), "standard"), [
    { field: "line2", code: "TOO_LONG" },
  ]);
  assert.deepEqual(validateAddress(at({ city: "c".repeat(31), recipient: ` ${"r".repeat(35)} ` }), "standard"), [
    { field: "city", code: "TOO_LONG" },
  ]);
});
test("unsupported or missing countries", () => {
  assert.deepEqual(validateAddress(at({ country: "FR", region: "", postalCode: "75001" }), "standard"), [
    { field: "country", code: "UNSUPPORTED_COUNTRY" },
  ]);
  assert.deepEqual(validateAddress(at({ country: "us" }), "standard"), [{ field: "country", code: "UNSUPPORTED_COUNTRY" }]);
  assert.deepEqual(validateAddress(at({ country: "" }), "standard"), [{ field: "country", code: "REQUIRED" }]);
});
test("postal codes follow the country format", () => {
  assert.deepEqual(validateAddress(at({ postalCode: "84601-1234" }), "standard"), []);
  assert.deepEqual(validateAddress(at({ postalCode: "8460" }), "standard"), [{ field: "postalCode", code: "INVALID_FORMAT" }]);
  const ca = at({ country: "CA", region: "BC", postalCode: "v6b 4y8", city: "Vancouver" });
  assert.deepEqual(validateAddress(ca, "standard"), []);
  assert.deepEqual(validateAddress(at({ postalCode: "V6B-4Y8" }, ca), "standard"), [{ field: "postalCode", code: "INVALID_FORMAT" }]);
  const nl = at({ country: "NL", region: "", postalCode: "1012AB", city: "Amsterdam" }, de);
  assert.deepEqual(validateAddress(nl, "standard"), []);
  assert.deepEqual(validateAddress(at({ postalCode: "204570" }, de), "standard"), [{ field: "postalCode", code: "INVALID_FORMAT" }]);
});
test("region is required and must be two capital letters for US and CA only", () => {
  assert.deepEqual(validateAddress(at({ region: "" }), "standard"), [{ field: "region", code: "REQUIRED" }]);
  assert.deepEqual(validateAddress(at({ region: "Utah" }), "standard"), [{ field: "region", code: "INVALID_FORMAT" }]);
  assert.deepEqual(validateAddress(at({ region: "ut" }), "standard"), [{ field: "region", code: "INVALID_FORMAT" }]);
  assert.deepEqual(validateAddress(at({ region: "Bayern 4" }, de), "standard"), []);
});
test("phone is optional except for express, and must look like a phone number", () => {
  assert.deepEqual(validateAddress(at({ phone: "" }), "standard"), []);
  assert.deepEqual(validateAddress(at({ phone: "  " }), "express"), [{ field: "phone", code: "REQUIRED" }]);
  assert.deepEqual(validateAddress(at({ phone: "(801) 555-0142" }), "express"), []);
  assert.deepEqual(validateAddress(at({ phone: "555-01" }), "standard"), [{ field: "phone", code: "INVALID_FORMAT" }]);
  assert.deepEqual(validateAddress(at({ phone: "call me 8015550142" }), "standard"), [{ field: "phone", code: "INVALID_FORMAT" }]);
  assert.deepEqual(validateAddress(at({ phone: "+1234567890123456" }), "standard"), [{ field: "phone", code: "INVALID_FORMAT" }]);
});
test("methods are only available in some countries", () => {
  assert.deepEqual(validateAddress(at({ phone: "+49 40 5550 1234" }, de), "express"), [{ field: "method", code: "METHOD_UNAVAILABLE" }]);
  assert.deepEqual(validateAddress(de, "economy"), [{ field: "method", code: "METHOD_UNAVAILABLE" }]);
  const ca = at({ country: "CA", region: "BC", postalCode: "V6B 4Y8" });
  assert.deepEqual(validateAddress(ca, "express"), []);
  assert.deepEqual(validateAddress(ca, "economy"), [{ field: "method", code: "METHOD_UNAVAILABLE" }]);
  assert.deepEqual(validateAddress(at({ country: "FR", region: "", postalCode: "75001" }), "economy"), [
    { field: "country", code: "UNSUPPORTED_COUNTRY" },
  ]);
});
test("errors come in field order with one error per field", () => {
  const bad = at({ recipient: "", line1: "z".repeat(40), region: "", postalCode: "abc", phone: "x" });
  assert.deepEqual(validateAddress(bad, "standard"), [
    { field: "recipient", code: "REQUIRED" },
    { field: "line1", code: "TOO_LONG" },
    { field: "region", code: "REQUIRED" },
    { field: "postalCode", code: "INVALID_FORMAT" },
    { field: "phone", code: "INVALID_FORMAT" },
  ]);
});
test("the input address is not modified", () => {
  const input = Object.freeze(at({ recipient: "  Dana Whitlock  " }));
  assert.deepEqual(validateAddress(input, "standard"), []);
  assert.equal(input.recipient, "  Dana Whitlock  ");
});
