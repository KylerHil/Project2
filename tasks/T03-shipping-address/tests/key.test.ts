import { test } from "node:test";
import assert from "node:assert/strict";
import { validateAddress } from "./solution.ts";
import type { Address } from "./reference.ts";
const us: Address = {
  recipient: "Dana Whitlock",
  line1: "418 Juniper Street",
  line2: "",
  city: "Provo",
  region: "UT",
  postalCode: "84601",
  country: "US",
  phone: "+1 801 555 0142",
};
const at = (p: Partial<Address>): Address => ({ ...us, ...p });
const PO = { field: "line1", code: "PO_BOX" };

test("express to a PO Box is rejected", () => {
  assert.deepEqual(validateAddress(at({ line1: "PO Box 418" }), "express"), [PO]);
});
test("all three spellings are recognised, ignoring case", () => {
  assert.deepEqual(validateAddress(at({ line1: "p.o. box 418" }), "express"), [PO]);
  assert.deepEqual(validateAddress(at({ line1: "POST OFFICE BOX 9" }), "express"), [PO]);
  assert.deepEqual(validateAddress(at({ line1: "Po box 12" }), "express"), [PO]);
});
test("line1 is trimmed before the check", () => {
  assert.deepEqual(validateAddress(at({ line1: "   PO Box 418" }), "express"), [PO]);
});
test("the error is reported in field order alongside other errors", () => {
  assert.deepEqual(validateAddress(at({ line1: "P.O. Box 5", recipient: "", phone: "" }), "express"), [
    { field: "recipient", code: "REQUIRED" },
    PO,
    { field: "phone", code: "REQUIRED" },
  ]);
});
test("street addresses and other methods are unaffected", () => {
  assert.deepEqual(validateAddress(at({ line1: "12 Box Elder Road" }), "express"), []);
  assert.deepEqual(validateAddress(at({ line1: "PO Box 418" }), "standard"), []);
  assert.deepEqual(validateAddress(at({ line1: "P.O. Box 77" }), "economy"), []);
  assert.deepEqual(validateAddress(at({ line1: `PO Box ${"9".repeat(40)}` }), "express"), [{ field: "line1", code: "TOO_LONG" }]);
});
