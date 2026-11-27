import { test } from "node:test";
import assert from "node:assert/strict";
import { scheduleReminder } from "./solution.ts";
import type { CalendarEvent, ReminderPrefs } from "./reference.ts";
// Local minute for day `d` (days since 2000-01-01) at hh:mm.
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

// General tests never produce a result between 22:00 and 07:00.
test("timed event uses the default lead time", () => {
  assert.equal(scheduleReminder(ev({}), prefs()), at(D, 14, 15));
});
test("per-kind lead time overrides the default, including zero", () => {
  const p = prefs({ leadByKind: { deadline: 1440, meeting: 0 } });
  assert.equal(scheduleReminder(ev({ kind: "deadline" }), p), at(D - 1, 14, 30));
  assert.equal(scheduleReminder(ev({ kind: "meeting" }), p), at(D, 14, 30));
  assert.equal(scheduleReminder(ev({ kind: "birthday" }), p), at(D, 14, 15));
});
test("lead times longer than a day", () => {
  assert.equal(scheduleReminder(ev({}), prefs({ defaultLeadMinutes: 2880 })), at(D - 2, 14, 30));
  assert.equal(scheduleReminder(ev({}), prefs({ defaultLeadMinutes: 20160 })), at(D - 14, 14, 30));
});
test("all-day events are reminded at 18:00 the evening before, ignoring the lead time", () => {
  const allDay = ev({ kind: "birthday", allDay: true, startsAt: at(D, 0, 0) });
  assert.equal(scheduleReminder(allDay, prefs()), at(D - 1, 18, 0));
  assert.equal(scheduleReminder(allDay, prefs({ leadByKind: { birthday: 1440 } })), at(D - 1, 18, 0));
  assert.equal(scheduleReminder(ev({ kind: "deadline", allDay: true, startsAt: at(D, 0, 0) }), prefs({ defaultLeadMinutes: 0 })), at(D - 1, 18, 0));
});
test("starting point is rounded down to a multiple of five", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 9, 7) }), prefs({ defaultLeadMinutes: 0 })), at(D, 9, 5));
  assert.equal(scheduleReminder(ev({}), prefs({ defaultLeadMinutes: 12 })), at(D, 14, 15));
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 9, 14) }), prefs({ defaultLeadMinutes: 4 })), at(D, 9, 10));
});
test("reminder is never before the creation time, which is not rounded", () => {
  assert.equal(scheduleReminder(ev({ createdAt: at(D, 14, 7) }), prefs({ defaultLeadMinutes: 30 })), at(D, 14, 7));
  assert.equal(scheduleReminder(ev({ createdAt: at(D, 14, 15) }), prefs()), at(D, 14, 15));
  assert.equal(scheduleReminder(ev({ createdAt: at(D, 14, 14) }), prefs()), at(D, 14, 15));
});
test("rounding happens before the creation time limit", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 14, 13), createdAt: at(D, 14, 12) }), prefs({ defaultLeadMinutes: 0 })), at(D, 14, 12));
});
test("events created after they start are reminded at the creation time", () => {
  assert.equal(scheduleReminder(ev({ startsAt: at(D, 14, 0), createdAt: at(D, 16, 3) }), prefs()), at(D, 16, 3));
});
test("all-day event created after 18:00 the evening before", () => {
  const allDay = ev({ kind: "birthday", allDay: true, startsAt: at(D, 0, 0), createdAt: at(D - 1, 20, 0) });
  assert.equal(scheduleReminder(allDay, prefs()), at(D - 1, 20, 0));
});
test("invalid applicable lead time throws RangeError", () => {
  for (const v of [7.5, Number.NaN, -15, 20161]) {
    assert.throws(() => scheduleReminder(ev({}), prefs({ defaultLeadMinutes: v })), RangeError);
    assert.throws(() => scheduleReminder(ev({ kind: "deadline" }), prefs({ leadByKind: { deadline: v } })), RangeError);
    assert.throws(
      () => scheduleReminder(ev({ kind: "birthday", allDay: true, startsAt: at(D, 0, 0) }), prefs({ defaultLeadMinutes: v })),
      RangeError,
    );
  }
});
test("invalid values that do not apply to the event are ignored", () => {
  assert.equal(scheduleReminder(ev({}), prefs({ leadByKind: { deadline: -5 } })), at(D, 14, 15));
  assert.equal(scheduleReminder(ev({}), prefs({ defaultLeadMinutes: -5, leadByKind: { meeting: 30 } })), at(D, 14, 0));
});
test("does not mutate inputs", () => {
  const e = Object.freeze(ev({ startsAt: at(D, 9, 7) }));
  const p = Object.freeze({ defaultLeadMinutes: 15, leadByKind: Object.freeze({ deadline: 60 }) });
  assert.equal(scheduleReminder(e, p), at(D, 8, 50));
  assert.equal(scheduleReminder(e, p), at(D, 8, 50));
  assert.deepEqual(p.leadByKind, { deadline: 60 });
});
