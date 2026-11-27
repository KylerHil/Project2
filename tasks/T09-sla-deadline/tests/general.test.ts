import { test } from "node:test";
import assert from "node:assert/strict";
import { slaDeadline } from "./solution.ts";
import type { DeskCalendar, Ticket } from "./reference.ts";
// 2026-03-02 is a Monday; 2026-03-06 a Friday; 2026-03-07 a Saturday; 2026-03-09 the next Monday.
// General tests only use calendars whose dates never fall on a weekday the clock visits.
const cal = (dates: string[] = []): DeskCalendar => ({ deskId: "emea-1", dates });
const t = (p: Partial<Ticket>): Ticket => ({
  id: "DW-1",
  priority: "urgent",
  plan: "standard",
  openedDate: "2026-03-02",
  openedMinute: 600,
  ...p,
});

test("opened during business hours counts from the opening minute", () => {
  assert.deepEqual(slaDeadline(t({}), cal()), { date: "2026-03-02", minute: 840 });
});
test("standard plan budget table", () => {
  const at = (priority: Ticket["priority"]) => slaDeadline(t({ priority, openedMinute: 540 }), cal());
  assert.deepEqual(at("urgent"), { date: "2026-03-02", minute: 780 });
  assert.deepEqual(at("high"), { date: "2026-03-02", minute: 1020 });
  assert.deepEqual(at("normal"), { date: "2026-03-04", minute: 1020 });
  assert.deepEqual(at("low"), { date: "2026-03-06", minute: 1020 });
});
test("premium plan budget table", () => {
  const at = (priority: Ticket["priority"]) =>
    slaDeadline(t({ priority, plan: "premium", openedMinute: 540 }), cal());
  assert.deepEqual(at("urgent"), { date: "2026-03-02", minute: 660 });
  assert.deepEqual(at("high"), { date: "2026-03-02", minute: 780 });
  assert.deepEqual(at("normal"), { date: "2026-03-03", minute: 1020 });
  assert.deepEqual(at("low"), { date: "2026-03-04", minute: 1020 });
});
test("opened before business hours starts at 09:00 the same day", () => {
  assert.deepEqual(slaDeadline(t({ openedMinute: 100 }), cal()), { date: "2026-03-02", minute: 780 });
  assert.deepEqual(slaDeadline(t({ openedMinute: 0 }), cal()), { date: "2026-03-02", minute: 780 });
});
test("opened at or after 17:00 starts at 09:00 the next business day", () => {
  assert.deepEqual(slaDeadline(t({ openedMinute: 1020 }), cal()), { date: "2026-03-03", minute: 780 });
  assert.deepEqual(slaDeadline(t({ openedMinute: 1439 }), cal()), { date: "2026-03-03", minute: 780 });
  assert.deepEqual(slaDeadline(t({ openedDate: "2026-03-06", openedMinute: 1100 }), cal()), {
    date: "2026-03-09",
    minute: 780,
  });
});
test("opened at the weekend starts on Monday", () => {
  assert.deepEqual(slaDeadline(t({ openedDate: "2026-03-07", openedMinute: 600 }), cal()), {
    date: "2026-03-09",
    minute: 780,
  });
  assert.deepEqual(slaDeadline(t({ openedDate: "2026-03-08", openedMinute: 100 }), cal()), {
    date: "2026-03-09",
    minute: 780,
  });
});
test("budget carries over the night and the weekend", () => {
  assert.deepEqual(slaDeadline(t({ priority: "high", openedMinute: 840 }), cal()), {
    date: "2026-03-03",
    minute: 840,
  });
  assert.deepEqual(slaDeadline(t({ priority: "high", openedDate: "2026-03-06", openedMinute: 960 }), cal()), {
    date: "2026-03-09",
    minute: 960,
  });
  assert.deepEqual(slaDeadline(t({ priority: "low", openedDate: "2026-03-04", openedMinute: 600 }), cal()), {
    date: "2026-03-11",
    minute: 600,
  });
});
test("a budget ending exactly at closing time reports 17:00 that day", () => {
  assert.deepEqual(slaDeadline(t({ openedMinute: 780 }), cal()), { date: "2026-03-02", minute: 1020 });
  assert.deepEqual(slaDeadline(t({ priority: "normal", openedMinute: 600 }), cal()), {
    date: "2026-03-05",
    minute: 600,
  });
  assert.deepEqual(slaDeadline(t({ priority: "high", plan: "premium", openedDate: "2026-03-06", openedMinute: 780 }), cal()), {
    date: "2026-03-06",
    minute: 1020,
  });
});
test("invalid opening minute throws RangeError", () => {
  for (const openedMinute of [-1, 1440, 600.5, Number.NaN]) {
    assert.throws(() => slaDeadline(t({ openedMinute }), cal()), RangeError);
  }
});
test("invalid opening date throws RangeError", () => {
  for (const openedDate of ["2026-3-02", "2026/03/02", "2026-13-01", "2026-02-30", "2023-02-29", " 2026-03-02", ""]) {
    assert.throws(() => slaDeadline(t({ openedDate }), cal()), RangeError);
  }
});
test("month boundaries and leap days", () => {
  assert.deepEqual(slaDeadline(t({ plan: "premium", openedDate: "2026-03-31", openedMinute: 1000 }), cal()), {
    date: "2026-04-01",
    minute: 640,
  });
  assert.deepEqual(slaDeadline(t({ priority: "high", openedDate: "2024-02-29", openedMinute: 960 }), cal()), {
    date: "2024-03-01",
    minute: 960,
  });
});
test("dates outside the counted span and ids do not change the result", () => {
  const c = cal(["2019-07-04", "2026-03-07", "2031-01-01"]);
  assert.deepEqual(slaDeadline(t({ id: "other", priority: "high", openedDate: "2026-03-06", openedMinute: 960 }), c), {
    date: "2026-03-09",
    minute: 960,
  });
  assert.deepEqual(slaDeadline(t({}), { deskId: "apac-2", dates: [] }), { date: "2026-03-02", minute: 840 });
});
test("does not mutate inputs", () => {
  const dates = Object.freeze(["2031-01-01", "2019-07-04"]);
  const c = Object.freeze({ deskId: "emea-1", dates });
  const ticket = Object.freeze(t({ priority: "normal", openedMinute: 1200 }));
  assert.deepEqual(slaDeadline(ticket, c), { date: "2026-03-05", minute: 1020 });
  assert.deepEqual([...dates], ["2031-01-01", "2019-07-04"]);
});
