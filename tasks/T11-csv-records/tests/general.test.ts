import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCustomerRows } from "./solution.ts";
import type { Customer } from "./reference.ts";
// General tests never contain a blank cell (or a missing cell) in a present optional column.
const H = ["id", "name", "email", "plan", "phone", "company", "notes"];
const row = (id: string, extra: Partial<Record<string, string>> = {}): string[] => {
  const v: Record<string, string> = {
    id,
    name: "Ann Lee",
    email: "ann@example.com",
    plan: "pro",
    phone: "+1 555 0100",
    company: "Lee Holdings Ltd",
    notes: "pays by transfer",
    ...extra,
  };
  return H.map((h) => v[h]!);
};
const cust = (id: string, p: Partial<Customer> = {}): Customer => ({
  id,
  name: "Ann Lee",
  email: "ann@example.com",
  plan: "pro",
  phone: "+1 555 0100",
  company: "Lee Holdings Ltd",
  notes: "pays by transfer",
  ...p,
});

test("a complete row produces a customer", () => {
  assert.deepEqual(parseCustomerRows([row("C1")], H), [cust("C1")]);
});
test("header names ignore case and surrounding whitespace, in any order", () => {
  const header = [" Email ", "PLAN", "Id", "name"];
  assert.deepEqual(parseCustomerRows([["ann@example.com", "Free", "C1", "Ann Lee"]], header), [
    cust("C1", { plan: "free", phone: null, company: null, notes: null }),
  ]);
});
test("optional columns absent from the header are null", () => {
  const header = ["id", "name", "email", "plan", "company"];
  assert.deepEqual(parseCustomerRows([["C1", "Ann Lee", "ann@example.com", "pro", "Lee Holdings Ltd"]], header), [
    cust("C1", { phone: null, notes: null }),
  ]);
});
test("unknown columns are ignored and the first duplicate header wins", () => {
  const header = ["owner", "id", "name", "email", "plan", "e-mail", "Email"];
  const r = ["bob", "C1", "Ann Lee", "ann@example.com", "pro", "x@y.z", "other@example.com"];
  assert.deepEqual(parseCustomerRows([r], header), [cust("C1", { phone: null, company: null, notes: null })]);
});
test("cells are trimmed and inner whitespace is kept", () => {
  const r = row("  C1 ", { name: "\tAnn  Lee ", phone: " +1 555 0100\n", company: " Lee  Holdings Ltd ", notes: " line1\nline2 " });
  assert.deepEqual(parseCustomerRows([r], H), [
    cust("C1", { name: "Ann  Lee", company: "Lee  Holdings Ltd", notes: "line1\nline2" }),
  ]);
  assert.deepEqual(parseCustomerRows([row("00042", { name: "ACME gmbh" })], H), [cust("00042", { name: "ACME gmbh" })]);
});
test("short rows missing a required cell are skipped; extra cells are ignored", () => {
  const header = ["id", "name", "email", "plan"];
  const out = parseCustomerRows([["C1", "Ann Lee", "ann@example.com"], ["C2", "Ann Lee", "ann@example.com", "pro", "x", "y"]], header);
  assert.deepEqual(out, [cust("C2", { phone: null, company: null, notes: null })]);
});
test("blank rows and comment rows are skipped", () => {
  const rows = [[], ["", "  ", "\t"], row("C1"), ["# trade fair", "x"], ["  #C9", "Ann", "a@b.c", "pro", "1", "2", "3"], row("C2")];
  assert.deepEqual(parseCustomerRows(rows, H), [cust("C1"), cust("C2")]);
  // A # outside the first cell has no special meaning.
  const header = ["name", "id", "email", "plan", "notes", "phone", "company"];
  const r = ["Ann Lee", "#7", "ann@example.com", "pro", "#vip", "+1 555 0100", "Lee Holdings Ltd"];
  assert.deepEqual(parseCustomerRows([r], header), [cust("#7", { notes: "#vip" })]);
});
test("rows with an empty required value are skipped", () => {
  const rows = [row(""), row("C1", { name: "  " }), row("C2", { email: "" }), row("C3", { plan: " " }), row("C4")];
  assert.deepEqual(parseCustomerRows(rows, H), [cust("C4")]);
});
test("emails are lower-cased and invalid emails skip the row", () => {
  const bad = ["ann.example.com", "ann@@example.com", "a@b@c", "@example.com", "ann@", "ann @example.com"];
  const rows = [...bad.map((email, i) => row(`B${i}`, { email })), row("C1", { email: " Ann@Example.COM " })];
  assert.deepEqual(parseCustomerRows(rows, H), [cust("C1")]);
});
test("plans ignore case and unknown plans skip the row", () => {
  const rows = [row("C1", { plan: "PRO" }), row("C2", { plan: " Enterprise " }), row("C3", { plan: "professional" }), row("C4", { plan: "free trial" })];
  assert.deepEqual(parseCustomerRows(rows, H), [cust("C1"), cust("C2", { plan: "enterprise" })]);
});
test("duplicate ids keep the first accepted row; skipped rows do not claim an id", () => {
  const rows = [
    row("C1", { email: "broken" }),
    row("C1", { name: "Second" }),
    row(" C1 ", { name: "Third" }),
    row("c1", { name: "Lower" }),
  ];
  assert.deepEqual(parseCustomerRows(rows, H), [cust("C1", { name: "Second" }), cust("c1", { name: "Lower" })]);
});
test("missing required column throws an Error naming it", () => {
  assert.throws(() => parseCustomerRows([row("C1")], ["id", "name", "plan", "phone"]), /email/);
  assert.throws(() => parseCustomerRows([], ["ID", "Name", "Email"]), /plan/);
});
test("empty rows with a valid header give an empty array", () => {
  assert.deepEqual(parseCustomerRows([], H), []);
});
test("does not mutate inputs", () => {
  const header = Object.freeze([...H]) as string[];
  const r = Object.freeze(row(" C1 ", { email: "ANN@example.com" })) as string[];
  const rows = Object.freeze([r, Object.freeze(["", ""]) as string[]]) as string[][];
  assert.deepEqual(parseCustomerRows(rows, header), [cust("C1")]);
  assert.equal(r[0], " C1 ");
});
