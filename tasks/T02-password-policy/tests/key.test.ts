import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPassword } from "./solution.ts";
import type { PasswordContext } from "./reference.ts";
const member: PasswordContext = { username: "mbrennan", email: "maria.brennan@harbourbakery.com", role: "member" };
const admin: PasswordContext = { ...member, role: "admin" };

test("three identical digits in a row are rejected", () => {
  assert.deepEqual(checkPassword("Harbour777Ledger", member), ["REPEATED_CHARACTERS"]);
});
test("runs of symbols, letters and spaces are rejected", () => {
  assert.deepEqual(checkPassword("Tax!!!Return7", member), ["REPEATED_CHARACTERS"]);
  assert.deepEqual(checkPassword("zzzHarbourLedger4", member), ["REPEATED_CHARACTERS"]);
  assert.deepEqual(checkPassword("Harbour   Ledger7!", admin), ["REPEATED_CHARACTERS"]);
});
test("long or multiple runs give the code once", () => {
  assert.deepEqual(checkPassword("Ledger7777777x", member), ["REPEATED_CHARACTERS"]);
  assert.deepEqual(checkPassword("aaaLedger7bbb", member), ["REPEATED_CHARACTERS"]);
});
test("pairs and mixed-case triples are fine", () => {
  assert.deepEqual(checkPassword("bookkeeper2024", member), []);
  assert.deepEqual(checkPassword("aAaHarbour7Ledger", member), []);
});
test("the code sorts in with other errors", () => {
  assert.deepEqual(checkPassword("aaa1", member), ["REPEATED_CHARACTERS", "TOO_SHORT"]);
});
