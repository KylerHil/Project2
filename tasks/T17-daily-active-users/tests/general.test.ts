import { test } from "node:test";
import assert from "node:assert/strict";
import { dailyActiveUsers } from "./solution.ts";
import type { ActivityEvent, User } from "./reference.ts";
// General tests only use customer email addresses; internal-account handling belongs to the key tests.
const user = (id: string, p: Partial<User> = {}): User => ({ id, email: `${id}@example.com`, status: "active", ...p });
const ev = (userId: string, date: string, type: ActivityEvent["type"] = "session_start"): ActivityEvent => ({ userId, date, type });

test("empty input gives an empty result", () => {
  assert.deepEqual(dailyActiveUsers([], []), {});
  assert.deepEqual(dailyActiveUsers([], [user("u1")]), {});
});
test("counts distinct users per date", () => {
  const users = [user("u1"), user("u2")];
  const events = [ev("u1", "2026-03-01"), ev("u2", "2026-03-01"), ev("u1", "2026-03-02")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-03-01": 2, "2026-03-02": 1 });
});
test("a user with many events on one date counts once", () => {
  const events = [ev("u1", "2026-03-01"), ev("u1", "2026-03-01", "screen_view"), ev("u1", "2026-03-01", "habit_logged")];
  assert.deepEqual(dailyActiveUsers(events, [user("u1")]), { "2026-03-01": 1 });
});
test("all engaged event types count", () => {
  const users = [user("a"), user("b"), user("c")];
  const events = [ev("a", "2026-04-10", "session_start"), ev("b", "2026-04-10", "screen_view"), ev("c", "2026-04-10", "habit_logged")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-04-10": 3 });
});
test("passive event types do not make a user active", () => {
  const events = [ev("u1", "2026-04-10", "push_received"), ev("u2", "2026-04-10", "app_backgrounded"), ev("u3", "2026-04-11")];
  assert.deepEqual(dailyActiveUsers(events, [user("u1"), user("u2"), user("u3")]), { "2026-04-11": 1 });
});
test("events from unknown user ids are ignored", () => {
  const events = [ev("ghost", "2026-05-01"), ev("u1", "2026-05-01"), ev("ghost", "2026-05-02")];
  assert.deepEqual(dailyActiveUsers(events, [user("u1")]), { "2026-05-01": 1 });
});
test("deleted accounts still count for their past activity", () => {
  const users = [user("u1", { status: "deleted" }), user("u2")];
  const events = [ev("u1", "2026-05-03"), ev("u2", "2026-05-03")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-05-03": 2 });
});
test("events with malformed dates are skipped", () => {
  const events = [ev("u1", "2026-5-3"), ev("u1", "2026-05-03T10:00:00Z"), ev("u1", ""), ev("u1", "2026-05-04")];
  assert.deepEqual(dailyActiveUsers(events, [user("u1")]), { "2026-05-04": 1 });
});
test("user ids are compared exactly", () => {
  const events = [ev("U1", "2026-06-01"), ev("u1", "2026-06-01")];
  assert.deepEqual(dailyActiveUsers(events, [user("u1"), user("U1")]), { "2026-06-01": 2 });
  assert.deepEqual(dailyActiveUsers([ev("U1", "2026-06-01")], [user("u1")]), {});
});
test("input order does not matter", () => {
  const users = [user("u1"), user("u2")];
  const events = [ev("u2", "2026-07-02"), ev("u1", "2026-07-01"), ev("u2", "2026-07-01"), ev("u1", "2026-07-02")];
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-07-01": 2, "2026-07-02": 2 });
  assert.deepEqual(dailyActiveUsers([...events].reverse(), [...users].reverse()), { "2026-07-01": 2, "2026-07-02": 2 });
});
test("dates with only passive or unknown activity are omitted", () => {
  const events = [ev("u1", "2026-08-01", "push_received"), ev("nobody", "2026-08-02"), ev("u1", "2026-08-03")];
  assert.deepEqual(dailyActiveUsers(events, [user("u1")]), { "2026-08-03": 1 });
});
test("does not mutate inputs", () => {
  const users = Object.freeze([Object.freeze(user("u1")), Object.freeze(user("u2"))]);
  const events = Object.freeze([Object.freeze(ev("u1", "2026-09-01")), Object.freeze(ev("u2", "2026-09-01", "screen_view"))]);
  assert.deepEqual(dailyActiveUsers(events, users), { "2026-09-01": 2 });
});
