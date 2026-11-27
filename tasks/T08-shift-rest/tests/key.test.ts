import { test } from "node:test";
import assert from "node:assert/strict";
import { canAssignShift } from "./solution.ts";
import type { Shift, Worker } from "./reference.ts";
const day = (n: number) => n * 1440;
const hour = (h: number) => h * 60;
const worker: Worker = { id: "w1", roles: ["care-assistant"], maxWeeklyMinutes: 3000, unavailable: [] };
const shift = (p: Partial<Shift>): Shift => ({
  id: "s", workerId: "w1", start: day(2) + hour(7), end: day(2) + hour(15), role: "care-assistant", status: "scheduled", ...p,
});
const check = (candidate: Shift, existing: Shift[]) => {
  const r = canAssignShift(worker, candidate, existing);
  return { ok: r.ok, reasons: [...r.reasons].sort() };
};

test("a shift starting right after another ends is refused", () => {
  const existing = [shift({ id: "a", start: day(1) + hour(23), end: day(2) + hour(7) })];
  assert.deepEqual(check(shift({ id: "c", workerId: null }), existing), { ok: false, reasons: ["REST_TOO_SHORT"] });
});
test("a late shift followed by an early shift is refused", () => {
  // Existing 14:00-22:00 on day 1; candidate 07:00 on day 2 leaves 9 hours.
  const existing = [shift({ id: "a", start: day(1) + hour(14), end: day(1) + hour(22) })];
  assert.deepEqual(check(shift({ id: "c", workerId: null }), existing), { ok: false, reasons: ["REST_TOO_SHORT"] });
});
test("the rule applies when the existing shift comes after the candidate", () => {
  // Candidate ends 15:00 day 2; existing starts 01:00 day 3, 10 hours later.
  const existing = [shift({ id: "a", start: day(3) + hour(1), end: day(3) + hour(9) })];
  assert.deepEqual(check(shift({ id: "c", workerId: null }), existing), { ok: false, reasons: ["REST_TOO_SHORT"] });
});
test("exactly 11 hours of rest is enough", () => {
  const existing = [shift({ id: "a", start: day(1) + hour(12), end: day(1) + hour(20) })];
  assert.deepEqual(check(shift({ id: "c", workerId: null }), existing), { ok: true, reasons: [] });
});
test("10 hours 59 minutes is not enough and is reported with other problems", () => {
  const existing = [shift({ id: "a", start: day(1) + hour(12), end: day(1) + hour(20) + 1 })];
  const candidate = shift({ id: "c", workerId: null, role: "nurse" });
  assert.deepEqual(check(candidate, existing), { ok: false, reasons: ["REST_TOO_SHORT", "ROLE_MISMATCH"] });
});
