import { test } from "node:test";
import assert from "node:assert/strict";
import { scheduleReminder } from "./solution.ts";
import type { CalendarEvent, ReminderPrefs } from "./reference.ts";
const at = (d: number, h: number, m: number) => d * 1440 + h * 60 + m;
const D = 9000;
const ev = (p: Partial<CalendarEvent>): CalendarEvent => ({
  id: "ev_1",
  kind: "meeting",
  startsAt: at(D, 14, 30),
  allDay: false,
  createdAt: at(D - 30, 10, 0),
  ...p,
});
const prefs = (p: Partial<ReminderPrefs> = {}): ReminderPrefs => ({ defaultLeadMinutes: 15, leadByKind: {}, ...p });

test("an early-morning reminder moves to 07:00 the same morning", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 7, 30) }), prefs({ defaultLeadMinutes: 60 })), at(D, 7, 0));
});
test("a late-evening reminder moves to 07:00 the next morning", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 23, 0) }), prefs({ defaultLeadMinutes: 30 })), at(D + 1, 7, 0));
});
test("boundaries: 22:00 is quiet, 21:55 and 07:00 are not", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 22, 15) }), prefs()), at(D + 1, 7, 0));
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 22, 10) }), prefs()), at(D, 21, 55));
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 7, 15) }), prefs()), at(D, 7, 0));
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 0, 0) }), prefs({ defaultLeadMinutes: 0 })), at(D, 7, 0));
});
test("the move applies even when 07:00 is after the event starts", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 6, 10) }), prefs()), at(D, 7, 0));
});
test("the move applies after the creation time limit", () => {
  const allDay = ev({ kind: "birthday", allDay: true, startsAt: at(D, 0, 0), createdAt: at(D - 1, 23, 10) });
  assert.equal(scheduleReminder(allDay, prefs()), at(D, 7, 0));
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 14, 0), createdAt: at(D, 2, 3) }), prefs({ defaultLeadMinutes: 1440 })), at(D, 7, 0));
});
