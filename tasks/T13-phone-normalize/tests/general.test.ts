import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePhone } from "./solution.ts";

// General tests never use input that starts with "00" after separator removal; that belongs to the key tests.
const E164 = /^\+[0-9]{8,15}$/;
function ok(raw: string, country: string, expected: string): void {
  const got = normalizePhone(raw, country);
  assert.equal(got, expected, `${raw} (${country})`);
  assert.match(expected, E164);
  assert.equal(normalizePhone(expected, country), expected, `idempotent: ${expected}`);
}

test("national format with trunk prefix for each country", () => {
  ok("030 901820", "DE", "+4930901820");
  ok("020 7946 0018", "GB", "+442079460018");
  ok("02 9374 4000", "AU", "+61293744000");
  ok("1 415 555 0132", "US", "+14155550132");
});
test("national format without trunk prefix", () => {
  ok("(415) 555-0132", "US", "+14155550132");
  ok("604 555 0199", "CA", "+16045550199");
  ok("30 901820", "DE", "+4930901820");
});
test("international format ignores the default country", () => {
  ok("+44 7700 900123", "DE", "+447700900123");
  ok("+1 604 555 0199", "GB", "+16045550199");
  ok("+61 2 9374 4000", "US", "+61293744000");
});
test("separators are ignored", () => {
  ok("+44 (20) 7946-0018", "GB", "+442079460018");
  ok("+44.20.7946.0018", "AU", "+442079460018");
  ok(" + 44 20 7946 0018 ", "GB", "+442079460018");
  ok("030/901820", "DE", "+4930901820");
  ok("415\t555\t0132", "US", "+14155550132");
});
test("invalid characters give null", () => {
  assert.equal(normalizePhone("1-800-FLOWERS", "US"), null);
  assert.equal(normalizePhone("+44 20 7946 0018 ext. 12", "GB"), null);
  assert.equal(normalizePhone("020,7946,0018", "GB"), null);
  assert.equal(normalizePhone("020_7946_0018", "GB"), null);
});
test("misplaced or repeated plus sign gives null", () => {
  assert.equal(normalizePhone("44+2079460018", "GB"), null);
  assert.equal(normalizePhone("++442079460018", "GB"), null);
  assert.equal(normalizePhone("+44+2079460018", "GB"), null);
  assert.equal(normalizePhone("2079460018+", "GB"), null);
});
test("unsupported calling code gives null", () => {
  assert.equal(normalizePhone("+33 1 23 45 67 89", "DE"), null);
  assert.equal(normalizePhone("+7 495 123 4567", "US"), null);
});
test("length rules per country", () => {
  assert.equal(normalizePhone("415 555 013", "US"), null);
  assert.equal(normalizePhone("020 7946 00189", "GB"), null);
  assert.equal(normalizePhone("030 1234", "DE"), null);
  ok("030 12345", "DE", "+493012345");
  ok("030 12345678 9", "DE", "+4930123456789");
  assert.equal(normalizePhone("030 12345678 90", "DE"), null);
  assert.equal(normalizePhone("02 9374 400", "AU"), null);
});
test("leading-digit rules on the national significant number", () => {
  assert.equal(normalizePhone("+44 (0)20 7946 0018", "GB"), null);
  assert.equal(normalizePhone("+1 115 555 0132", "US"), null);
  assert.equal(normalizePhone("1 1 415 555 0132", "US"), null);
});
test("default country is trimmed and case-insensitive", () => {
  ok("030 901820", "de", "+4930901820");
  ok("030 901820", " De ", "+4930901820");
});
test("unsupported default country gives null even for international input", () => {
  assert.equal(normalizePhone("+44 20 7946 0018", "FR"), null);
  assert.equal(normalizePhone("030 901820", "DEU"), null);
  assert.equal(normalizePhone("030 901820", ""), null);
});
test("empty and separator-only input gives null", () => {
  assert.equal(normalizePhone("", "US"), null);
  assert.equal(normalizePhone("   ", "US"), null);
  assert.equal(normalizePhone("( ) -", "US"), null);
  assert.equal(normalizePhone("+", "US"), null);
});
test("national numbers are never reinterpreted as another country", () => {
  ok("4930901820", "US", "+14930901820");
  assert.equal(normalizePhone("4155550132", "DE"), "+494155550132");
});
