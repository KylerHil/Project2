import { test } from "node:test";
import assert from "node:assert/strict";
import { slaDeadline } from "./solution.ts";
import type { DeskCalendar, Ticket } from "./reference.ts";
// 2026-03-02 is a Monday; 2026-03-06 a Friday; 2026-03-09 the next Monday.
const cal = (dates: string[]): DeskCalendar => ({ deskId: "emea-1", dates });
const t = (p: Partial<Ticket>): Ticket => ({
  id: "DW-1",
  priority: "urgent",
  plan: "standard",
  openedDate: "2026-03-02",
  openedMinute: 600,
  ...p,
});

test("a listed weekday in the middle of the span is skipped", () => {
  assert.deepEqual(slaDeadline(t({ priority: "high" }), cal(["2026-03-03"])), { date: "2026-03-04", minute: 600 });
});
test("a ticket opened during the day on a listed date starts the next business day", () => {
  assert.deepEqual(slaDeadline(t({ openedDate: "2026-03-04" }), cal(["2026-03-04"])), {
    date: "2026-03-05",
    minute: 780,
  });
});
test("a ticket opened before hours on a listed date starts the next business day", () => {
  assert.deepEqual(slaDeadline(t({ openedDate: "2026-03-09", openedMinute: 300 }), cal(["2026-03-09"])), {
    date: "2026-03-10",
    minute: 780,
  });
});
test("consecutive listed dates before a weekend are all skipped", () => {
  assert.deepEqual(
    slaDeadline(t({ priority: "high", openedDate: "2026-03-04", openedMinute: 900 }), cal(["2026-03-06", "2026-03-05"])),
    { date: "2026-03-09", minute: 900 },
  );
});
test("unsorted lists with duplicates work, including the next-day start", () => {
  assert.deepEqual(slaDeadline(t({ openedMinute: 1020 }), cal(["2026-12-25", "2026-03-03", "2026-03-03"])), {
    date: "2026-03-04",
    minute: 780,
  });
});
test("a listed date that falls at the weekend changes nothing", () => {
  assert.deepEqual(
    slaDeadline(t({ priority: "high", openedDate: "2026-03-06", openedMinute: 960 }), cal(["2026-03-07"])),
    { date: "2026-03-09", minute: 960 },
  );
});
