import { test } from "node:test";
import assert from "node:assert/strict";
import { expandMonthly } from "./solution.ts";
import type { MonthlyRule } from "./reference.ts";
const rule = (p: Partial<MonthlyRule>): MonthlyRule => ({
  startDate: "2026-01-01", dayOfMonth: 31, intervalMonths: 1, endDate: null, skipDates: [], ...p,
});

test("the 31st falls back to the last day of shorter months", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-01-31" }), 6), [
    "2026-01-31", "2026-02-28", "2026-03-31", "2026-04-30", "2026-05-31", "2026-06-30",
  ]);
});
test("the 30th uses 29 February in a leap year", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2028-01-15", dayOfMonth: 30 }), 3), ["2028-01-30", "2028-02-29", "2028-03-30"]);
});
test("quarterly on the 31st", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-02-01", intervalMonths: 3 }), 4), ["2026-02-28", "2026-05-31", "2026-08-31", "2026-11-30"]);
});
test("a start date in a short month uses its last day", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-04-15" }), 2), ["2026-04-30", "2026-05-31"]);
});
test("the end date applies to the month-end date", () => {
  assert.deepEqual(expandMonthly(rule({ endDate: "2026-02-28" }), 5), ["2026-01-31", "2026-02-28"]);
});
test("a skip date can remove a month-end occurrence", () => {
  assert.deepEqual(expandMonthly(rule({ startDate: "2026-04-01", skipDates: ["2026-04-30"] }), 2), ["2026-05-31", "2026-06-30"]);
});
