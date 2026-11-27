import { test } from "node:test";
import assert from "node:assert/strict";
import { expandMonthly } from "./solution.ts";
import type { MonthlyRule } from "./reference.ts";
// General tests only use days of month up to 28; later days belong to the key tests.
const rule = (p: Partial<MonthlyRule>): MonthlyRule => ({
  startDate: "2026-01-01", dayOfMonth: 15, intervalMonths: 1, endDate: null, skipDates: [], ...p,
});

test("simple monthly schedule", () => {
  assert.deepEqual(expandMonthly(rule({}), 3), ["2026-01-15", "2026-02-15", "2026-03-15"]);
});
test("first occurrence relative to the start date", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-03-15" }), 2), ["2026-03-15", "2026-04-15"]);
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-03-20" }), 2), ["2026-04-15", "2026-05-15"]);
});
test("quarterly schedule keeps its candidate months", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-03-20", intervalMonths: 3 }), 3), ["2026-06-15", "2026-09-15", "2026-12-15"]);
});
test("intervals cross year boundaries", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-10-01", dayOfMonth: 1, intervalMonths: 5 }), 4), [
    "2026-10-01", "2027-03-01", "2027-08-01", "2028-01-01",
  ]);
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-02-28", dayOfMonth: 28, intervalMonths: 12 }), 3), ["2026-02-28", "2027-02-28", "2028-02-28"]);
});
test("end date is inclusive and can stop early", () => {
  assert.deepEqual(expandMonthly(rule({ endDate: "2026-03-15" }), 10), ["2026-01-15", "2026-02-15", "2026-03-15"]);
  assert.deepEqual(expandMonthly(rule({ dayOfMonth: 20, endDate: "2026-03-10" }), 10), ["2026-01-20", "2026-02-20"]);
});
test("end date before start date gives an empty result", () => {
  assert.deepEqual(expandMonthly(rule({ endDate: "2025-12-31" }), 3), []);
});
test("skip dates are omitted and do not count", () => {
  const skipDates = ["2026-02-15", "2026-02-14", "2026-02-15", "2025-06-15"];
  assert.deepEqual(expandMonthly(rule({ dayOfMonth: 15, skipDates }), 3), ["2026-01-15", "2026-03-15", "2026-04-15"]);
});
test("count zero returns an empty array", () => {
  assert.deepEqual(expandMonthly(rule({}), 0), []);
});
test("invalid parameters throw RangeError", () => {
  for (const dayOfMonth of [0, 32, 1.5, Number.NaN]) assert.throws(() => expandMonthly(rule({ dayOfMonth }), 1), RangeError);
  for (const intervalMonths of [0, -1, 2.5]) assert.throws(() => expandMonthly(rule({ intervalMonths }), 1), RangeError);
  for (const count of [-1, 3.5, Number.NaN]) assert.throws(() => expandMonthly(rule({}), count), RangeError);
  assert.throws(() => expandMonthly(rule({ dayOfMonth: 0 }), 0), RangeError);
});
test("the horizon stops after 1200 candidate months", () => {
  const monthly = expandMonthly(rule({ dayOfMonth: 1 }), 5000);
  assert.equal(monthly.length, 1200);
  assert.equal(monthly[1199], "2125-12-01");
  const yearly = expandMonthly(rule({ startDate: "2026-03-20", dayOfMonth: 1, intervalMonths: 12 }), 5000);
  assert.equal(yearly.length, 1199);
  assert.equal(yearly[0], "2027-03-01");
});
test("does not mutate frozen inputs", () => {
  const r = Object.freeze(rule({ skipDates: Object.freeze(["2026-01-15"]) }));
  assert.deepEqual(expandMonthly(r, 2), ["2026-02-15", "2026-03-15"]);
});
