import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePhone } from "./solution.ts";

test("00 followed by a calling code is international regardless of default country", () => {
  assert.equal(normalizePhone("0044 20 7946 0018", "US"), "+442079460018");
});
test("00 is not read as a trunk prefix in a trunk-prefix country", () => {
  assert.equal(normalizePhone("0049 30 901820", "DE"), "+4930901820");
});
test("00 with separators and the North American calling code", () => {
  assert.equal(normalizePhone("00 1 (604) 555-0199", "AU"), "+16045550199");
});
test("00 with Australian calling code from a UK default", () => {
  assert.equal(normalizePhone("0061 2 9374 4000", "GB"), "+61293744000");
});
test("00 with an unsupported calling code is null, not a national number", () => {
  assert.equal(normalizePhone("0033 1 23 45 67 89", "DE"), null);
});
