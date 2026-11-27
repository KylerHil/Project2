import { test } from "node:test";
import assert from "node:assert/strict";
import { canAssignShift } from "./solution.ts";
import type { Shift, Worker } from "./reference.ts";
// In general tests the worker's non-overlapping active shifts are always at least 11 hours apart from the candidate;
// rest between shifts belongs to the key tests.
const day = (n: number) => n * 1440;
const hour = (h: number) => h * 60;
const baseWorker: Worker = { id: "w1", roles: ["care-assistant", "senior-carer"], maxWeeklyMinutes: 2250, unavailable: [] };
const shift = (p: Partial<Shift>): Shift => ({
  id: "s", workerId: "w1", start: day(2) + hour(7), end: day(2) + hour(15), role: "care-assistant", status: "scheduled", ...p,
});
const check = (candidate: Shift, existing: readonly Shift[], w: Partial<Worker> = {}) => {
  const r = canAssignShift({ ...baseWorker, ...w }, candidate, existing);
  return { ok: r.ok, reasons: [...r.reasons].sort() };
};
const OK = { ok: true, reasons: [] };

test("empty roster allows a valid shift", () => {
  assert.deepEqual(check(shift({ id: "c", workerId: null }), []), OK);
});
test("invalid candidate returns only INVALID_SHIFT", () => {
  const bad = shift({ id: "c", start: day(2) + hour(15), end: day(2) + hour(15), role: "nurse" });
  assert.deepEqual(check(bad, [], { unavailable: [{ start: 0, end: day(30) }] }), { ok: false, reasons: ["INVALID_SHIFT"] });
  assert.deepEqual(check(shift({ id: "c", start: day(2) + hour(15), end: day(2) + hour(7) }), []), { ok: false, reasons: ["INVALID_SHIFT"] });
});
test("role mismatch, including a worker without roles", () => {
  assert.deepEqual(check(shift({ id: "c", role: "nurse" }), []), { ok: false, reasons: ["ROLE_MISMATCH"] });
  assert.deepEqual(check(shift({ id: "c" }), [], { roles: [] }), { ok: false, reasons: ["ROLE_MISMATCH"] });
});
test("overlap with an active shift is reported once", () => {
  const existing = [shift({ id: "a", start: day(2) + hour(10), end: day(2) + hour(18) }), shift({ id: "b", start: day(2) + hour(8), end: day(2) + hour(9) })];
  assert.deepEqual(check(shift({ id: "c" }), existing), { ok: false, reasons: ["OVERLAP"] });
});
test("containment and identical times overlap", () => {
  assert.deepEqual(check(shift({ id: "c" }), [shift({ id: "a", start: day(2) + hour(6), end: day(2) + hour(16) })]), { ok: false, reasons: ["OVERLAP"] });
  assert.deepEqual(check(shift({ id: "c" }), [shift({ id: "a" })]), { ok: false, reasons: ["OVERLAP"] });
});
test("other workers, open shifts and cancelled shifts are ignored", () => {
  const existing = [
    shift({ id: "a", workerId: "w2" }),
    shift({ id: "b", workerId: null }),
    shift({ id: "d", status: "cancelled", start: day(2) + hour(1), end: day(2) + hour(23) }),
  ];
  assert.deepEqual(check(shift({ id: "c" }), existing), OK);
});
test("an edited shift does not clash with its stored version", () => {
  assert.deepEqual(check(shift({ id: "a", end: day(2) + hour(16) }), [shift({ id: "a" })]), OK);
});
test("unavailability overlapping the shift is reported; touching periods are fine", () => {
  assert.deepEqual(check(shift({ id: "c" }), [], { unavailable: [{ start: day(2) + hour(14), end: day(2) + hour(20) }] }), { ok: false, reasons: ["UNAVAILABLE"] });
  assert.deepEqual(check(shift({ id: "c" }), [], { unavailable: [{ start: day(2), end: day(2) + hour(7) }, { start: day(2) + hour(15), end: day(3) }] }), OK);
});
test("weekly limit counts active shifts starting in the same week", () => {
  // Week 0 is days 0-6. Day shifts of 480 minutes on days 0, 1, 3, 4 (each 16 hours apart from the next) plus the candidate on day 2.
  const existing = [0, 1, 3, 4].map((d) => shift({ id: `e${d}`, start: day(d) + hour(7), end: day(d) + hour(15) }));
  assert.deepEqual(check(shift({ id: "c" }), existing, { maxWeeklyMinutes: 2400 }), OK);
  assert.deepEqual(check(shift({ id: "c" }), existing, { maxWeeklyMinutes: 2399 }), { ok: false, reasons: ["WEEKLY_LIMIT"] });
});
test("shifts in other weeks do not count, and a Sunday night counts in the week it starts", () => {
  // Night from Sunday (day 6) 19:30 to Monday (day 7) 07:30 counts in week 0 only.
  const night = shift({ id: "n", start: day(6) + hour(19.5), end: day(7) + hour(7.5) });
  const candidate = shift({ id: "c", start: day(8) + hour(7), end: day(8) + hour(15) });
  assert.deepEqual(check(candidate, [night], { maxWeeklyMinutes: 480 }), OK);
  assert.deepEqual(check(shift({ id: "c", start: day(2) + hour(7), end: day(2) + hour(15) }), [night], { maxWeeklyMinutes: 1199 }), { ok: false, reasons: ["WEEKLY_LIMIT"] });
});
test("a limit of zero refuses every shift", () => {
  assert.deepEqual(check(shift({ id: "c" }), [], { maxWeeklyMinutes: 0 }), { ok: false, reasons: ["WEEKLY_LIMIT"] });
});
test("several broken rules are reported together", () => {
  const existing = [shift({ id: "a", start: day(2) + hour(12), end: day(2) + hour(20) })];
  const r = check(shift({ id: "c", role: "nurse" }), existing, { maxWeeklyMinutes: 600, unavailable: [{ start: day(2), end: day(3) }] });
  assert.deepEqual(r, { ok: false, reasons: ["OVERLAP", "ROLE_MISMATCH", "UNAVAILABLE", "WEEKLY_LIMIT"] });
});
test("does not mutate frozen inputs and returns a fresh result", () => {
  const w = Object.freeze({ ...baseWorker, roles: Object.freeze(["care-assistant"]), unavailable: Object.freeze([]) });
  const existing = Object.freeze([Object.freeze(shift({ id: "a", start: day(5) + hour(7), end: day(5) + hour(15) }))]);
  const r1 = canAssignShift(w, Object.freeze(shift({ id: "c" })), existing);
  r1.reasons.push("X");
  assert.deepEqual(canAssignShift(w, Object.freeze(shift({ id: "c" })), existing), OK);
});
