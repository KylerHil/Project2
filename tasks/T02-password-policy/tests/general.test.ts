import { test } from "node:test";
import assert from "node:assert/strict";
import { checkPassword } from "./solution.ts";
import type { PasswordContext } from "./reference.ts";
// General tests never use three identical characters in a row; that belongs to the key tests.
const member: PasswordContext = { username: "mbrennan", email: "maria.brennan@harbourbakery.com", role: "member" };
const admin: PasswordContext = { ...member, role: "admin" };

test("a good member password has no errors", () => {
  assert.deepEqual(checkPassword("Harbour7Ledger", member), []);
});
test("member length limits are 10 to 128 characters", () => {
  assert.deepEqual(checkPassword("Short7pw", member), ["TOO_SHORT"]);
  assert.deepEqual(checkPassword("Abcdefgh12", member), []);
  assert.deepEqual(checkPassword("ab1".repeat(42) + "xy", member), []);
  assert.deepEqual(checkPassword("ab1".repeat(43), member), ["TOO_LONG"]);
});
test("length counts code points, not UTF-16 units", () => {
  assert.deepEqual(checkPassword("Ledger7\u{1F600}\u{1F600}", member), ["TOO_SHORT"]);
  assert.deepEqual(checkPassword("Ledger7\u{1F600}\u{1F600}x", member), []);
});
test("admins need 14 characters and a symbol", () => {
  assert.deepEqual(checkPassword("Harbour7Ledger", admin), ["NO_SYMBOL"]);
  assert.deepEqual(checkPassword("Harbour7Ledger!", admin), []);
  assert.deepEqual(checkPassword("Harbour7Led!", admin), ["TOO_SHORT"]);
  assert.deepEqual(checkPassword("Harbour 7 Ledger", admin), ["NO_SYMBOL"]);
});
test("a letter and a digit are required", () => {
  assert.deepEqual(checkPassword("2024-09-15-77", member), ["NO_LETTER"]);
  assert.deepEqual(checkPassword("HarbourLedgerBook", member), ["NO_DIGIT"]);
  assert.deepEqual(checkPassword("Øresund2024x", member), []);
});
test("leading or trailing whitespace is rejected, inner spaces are fine", () => {
  assert.deepEqual(checkPassword(" Harbour7Ledger", member), ["EDGE_WHITESPACE"]);
  assert.deepEqual(checkPassword("Harbour7Ledger\t", member), ["EDGE_WHITESPACE"]);
  assert.deepEqual(checkPassword("Harbour 7 Ledger", member), []);
});
test("the username may not appear in the password, ignoring case", () => {
  assert.deepEqual(checkPassword("MBrennan2024x", member), ["CONTAINS_USERNAME"]);
  assert.deepEqual(checkPassword("Royal7Ledger", { ...member, username: "al" }), []);
});
test("the email local part may not appear in the password, ignoring case", () => {
  assert.deepEqual(checkPassword("MARIA.Brennan7", member), ["CONTAINS_EMAIL"]);
  assert.deepEqual(checkPassword("Joel7Ledgers", { ...member, email: "jo@harbourbakery.com" }), []);
});
test("common passwords are rejected, ignoring case", () => {
  assert.deepEqual(checkPassword("Password123", member), ["COMMON_PASSWORD"]);
  assert.deepEqual(checkPassword("ledgerly", member), ["COMMON_PASSWORD", "NO_DIGIT", "TOO_SHORT"]);
});
test("all errors are reported once each, in alphabetical order", () => {
  assert.deepEqual(checkPassword("", member), ["NO_DIGIT", "NO_LETTER", "TOO_SHORT"]);
  assert.deepEqual(checkPassword("", admin), ["NO_DIGIT", "NO_LETTER", "NO_SYMBOL", "TOO_SHORT"]);
  assert.deepEqual(checkPassword(" mbrennan ", member), ["CONTAINS_USERNAME", "EDGE_WHITESPACE", "NO_DIGIT"]);
});
test("inputs are not modified", () => {
  const ctx = Object.freeze({ ...member });
  assert.deepEqual(checkPassword("Harbour7Ledger", ctx), []);
  assert.deepEqual(ctx, member);
});
