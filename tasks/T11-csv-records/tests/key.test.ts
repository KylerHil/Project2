import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCustomerRows } from "./solution.ts";

const H = ["id", "name", "email", "plan", "phone", "company", "notes"];

test("empty optional cells become null", () => {
  const [c] = parseCustomerRows([["C1", "Ann Lee", "ann@example.com", "pro", "", "", ""]], H);
  assert.equal(c!.phone, null);
  assert.equal(c!.company, null);
  assert.equal(c!.notes, null);
});
test("whitespace-only optional cells become null", () => {
  const [c] = parseCustomerRows([["C1", "Ann Lee", "ann@example.com", "pro", "   ", "\t", " \n "]], H);
  assert.deepEqual([c!.phone, c!.company, c!.notes], [null, null, null]);
});
test("optional cells missing from a short row become null", () => {
  const [c] = parseCustomerRows([["C1", "Ann Lee", "ann@example.com", "pro", "+1 555 0100"]], H);
  assert.deepEqual([c!.phone, c!.company, c!.notes], ["+1 555 0100", null, null]);
});
test("blank and filled optional cells mix within one file", () => {
  const out = parseCustomerRows(
    [
      ["C1", "Ann Lee", "ann@example.com", "pro", " ", "Lee Ltd", ""],
      ["C2", "Bo Chen", "bo@example.com", "free", "123", "  ", " vip "],
    ],
    H,
  );
  assert.deepEqual(out, [
    { id: "C1", name: "Ann Lee", email: "ann@example.com", plan: "pro", phone: null, company: "Lee Ltd", notes: null },
    { id: "C2", name: "Bo Chen", email: "bo@example.com", plan: "free", phone: "123", company: null, notes: "vip" },
  ]);
});
test("blank cells in a reordered header with one optional column", () => {
  const header = ["Notes", "EMAIL", "id", "plan", "name"];
  assert.deepEqual(parseCustomerRows([["  ", "ann@example.com", "C1", "pro", "Ann Lee"]], header), [
    { id: "C1", name: "Ann Lee", email: "ann@example.com", plan: "pro", phone: null, company: null, notes: null },
  ]);
});
