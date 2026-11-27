import { test } from "node:test";
import assert from "node:assert/strict";
import { dailyActiveUsers } from "./solution.ts";
import type { ActivityEvent, User } from "./reference.ts";
const user = (id: string, email: string): User => ({ id, email, status: "active" });
const ev = (userId: string, date: string, type: ActivityEvent["type"] = "session_start"): ActivityEvent => ({ userId, date, type });

test("internal accounts are not counted", () => {
  const users = [user("c1", "kim@example.com"), user("s1", "dana@tidepool.io")];
  const events = [ev("c1", "2026-03-01"), ev("s1", "2026-03-01")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-03-01": 1 });
});
test("internal domain match is case-insensitive", () => {
  const users = [user("c1", "kim@example.com"), user("s1", "Dana.Ruiz@Tidepool.IO"), user("s2", "OPS@TIDEPOOL.IO")];
  const events = [ev("c1", "2026-03-02"), ev("s1", "2026-03-02", "habit_logged"), ev("s2", "2026-03-02", "screen_view")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-03-02": 1 });
});
test("a date with only internal activity is omitted", () => {
  const users = [user("c1", "kim@example.com"), user("s1", "dana@tidepool.io")];
  const events = [ev("s1", "2026-03-03"), ev("s1", "2026-03-04"), ev("c1", "2026-03-04")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-03-04": 1 });
});
test("only internal accounts gives an empty result", () => {
  const users = [user("s1", "a@tidepool.io"), user("s2", "b@Tidepool.io")];
  const events = [ev("s1", "2026-03-05"), ev("s2", "2026-03-06")];
  assert.deepEqual(dailyActiveUsers(events, users), {});
});
test("similar but different domains are still counted", () => {
  const users = [user("c1", "kim@tidepool.com"), user("c2", "lee@mytidepool.io"), user("s1", "dana@tidepool.io")];
  const events = [ev("c1", "2026-03-07"), ev("c2", "2026-03-07"), ev("s1", "2026-03-07")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-03-07": 2 });
});
