import { test } from "node:test";
import assert from "node:assert/strict";
import { canBook } from "./solution.ts";
import type { Appointment } from "./reference.ts";
const appt = (p: Partial<Appointment>): Appointment => ({ id: "x", roomId: "r1", start: 600, end: 660, status: "confirmed", ...p });

// General tests only use same-room appointments that clearly overlap or are separated by 40+ minutes;
// short gaps between same-room appointments belong to the key tests.
test("empty list allows a valid candidate", () => {
  assert.equal(canBook([], appt({ id: "c" })), true);
});
test("invalid candidate range is rejected", () => {
  assert.equal(canBook([], appt({ id: "c", start: 700, end: 700 })), false);
  assert.equal(canBook([], appt({ id: "c", start: 700, end: 650 })), false);
});
test("clear overlap in the same room is rejected", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 630, end: 690 })), false);
});
test("containment is rejected", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 720 })], appt({ id: "c", start: 630, end: 650 })), false);
  assert.equal(canBook([appt({ id: "a", start: 630, end: 650 })], appt({ id: "c", start: 600, end: 720 })), false);
});
test("well separated appointments are allowed", () => {
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 700, end: 760 })), true);
  assert.equal(canBook([appt({ id: "a", start: 600, end: 660 })], appt({ id: "c", start: 480, end: 540 })), true);
});
test("different rooms never conflict", () => {
  assert.equal(canBook([appt({ id: "a", roomId: "r2" })], appt({ id: "c", roomId: "r1" })), true);
  assert.equal(canBook([appt({ id: "a", roomId: "R1" })], appt({ id: "c", roomId: "r1" })), true);
});
test("cancelled appointments are ignored", () => {
  assert.equal(canBook([appt({ id: "a", status: "cancelled" })], appt({ id: "c" })), true);
});
test("tentative appointments hold the room", () => {
  assert.equal(canBook([appt({ id: "a", status: "tentative" })], appt({ id: "c", start: 630, end: 690 })), false);
});
test("an edit does not conflict with its own previous version", () => {
  assert.equal(canBook([appt({ id: "c", start: 600, end: 660 })], appt({ id: "c", start: 630, end: 690 })), true);
});
test("an edit still conflicts with other appointments", () => {
  const existing = [appt({ id: "c", start: 600, end: 660 }), appt({ id: "b", start: 700, end: 760 })];
  assert.equal(canBook(existing, appt({ id: "c", start: 690, end: 730 })), false);
});
test("unsorted list: a conflict late in the list is found", () => {
  const existing = [
    appt({ id: "a", start: 2000, end: 2060 }),
    appt({ id: "b", roomId: "r2", start: 600, end: 660 }),
    appt({ id: "d", start: 100, end: 160 }),
    appt({ id: "e", start: 610, end: 640 }),
  ];
  assert.equal(canBook(existing, appt({ id: "c", start: 600, end: 660 })), false);
});
test("does not mutate inputs", () => {
  const existing = Object.freeze([Object.freeze(appt({ id: "a", start: 900, end: 960 }))]);
  assert.equal(canBook(existing, Object.freeze(appt({ id: "c" }))), true);
});
