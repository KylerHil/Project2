import { test } from "node:test";
import assert from "node:assert/strict";
import { checkUsername } from "./solution.ts";

test("a period in the candidate does not avoid an existing name", () => {
  assert.deepEqual(checkUsername("John.Smith", ["johnsmith"]), { available: false, code: "TAKEN" });
});
test("a period in the existing name still blocks the plain form", () => {
  assert.deepEqual(checkUsername("johnsmith", ["John.Smith"]), { available: false, code: "TAKEN" });
});
test("several periods are all ignored", () => {
  assert.equal(checkUsername("j.ohn.smith", ["JohnSmith"]).code, "TAKEN");
  assert.equal(checkUsername("a.l.e.x", ["al.ex"]).code, "TAKEN");
});
test("letter case is ignored", () => {
  assert.equal(checkUsername("MARIGOLD", ["marigold"]).code, "TAKEN");
});
test("underscores and hyphens are not ignored", () => {
  assert.equal(checkUsername("john_smith", ["johnsmith"]).code, "OK");
  assert.equal(checkUsername("john-smith", ["john.smith"]).code, "OK");
});
