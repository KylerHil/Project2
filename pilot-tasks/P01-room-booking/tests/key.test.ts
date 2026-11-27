import { test } from "node:test";
import assert from "node:assert/strict";
import { canBook } from "./solution.ts";
import type { Appointment } from "./reference.ts";
const appt = (p: Partial<Appointment>): Appointment => ({ id: "x", roomId: "r1", start: 600, end: 660, status: "confirmed", ...p });

test("candidate starting exactly when a same-room appointment ends is rejected", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 660, end: 720 })), false);
});
test("candidate starting 9 minutes after a same-room appointment ends is rejected", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 669, end: 720 })), false);
});
test("candidate ending 5 minutes before a same-room appointment starts is rejected", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 500, end: 595 })), false);
});
test("a gap of exactly 10 minutes on either side is allowed", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 670, end: 730 })), true);
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 530, end: 590 })), true);
});
test("fitting between two neighbours needs 10 minutes on both sides", () => {
  const existing = [appt({ id: "a", start: 540, end: 600 }), appt({ id: "b", start: 690, end: 750 })];
  assert.equal(canBook(existing, appt({ id: "c", start: 610, end: 680 })), true);
  assert.equal(canBook(existing, appt({ id: "c", start: 605, end: 680 })), false);
});
