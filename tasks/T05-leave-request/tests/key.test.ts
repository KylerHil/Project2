import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLeaveRequest } from "./solution.ts";
import type { LeavePolicy, LeaveRequest } from "./reference.ts";
const policy: LeavePolicy = { allowedTypes: ["annual", "sick", "unpaid", "parental"], minNoticeDays: 0, payrollLockedThrough: null };
const req = (p: Partial<LeaveRequest>): LeaveRequest => ({
  id: "r1", employeeId: "e1", type: "annual", startDate: "2026-03-01", endDate: "2026-03-01", halfDay: false, submittedOn: "2026-01-10", ...p,
});
const codes = (r: LeaveRequest) => validateLeaveRequest(r, policy).map((e) => e.code).sort();

test("exactly 14 calendar days is allowed", () => {
  assert.deepEqual(codes(req({ startDate: "2026-03-01", endDate: "2026-03-14" })), []);
});
test("15 calendar days counting both ends is rejected", () => {
  assert.deepEqual(codes(req({ startDate: "2026-03-01", endDate: "2026-03-15" })), ["SPAN_TOO_LONG"]);
});
test("15 days across a month end is rejected", () => {
  assert.deepEqual(codes(req({ type: "sick", startDate: "2026-04-20", endDate: "2026-05-04" })), ["SPAN_TOO_LONG"]);
});
test("15 days over a leap-year February end is rejected", () => {
  assert.deepEqual(codes(req({ type: "unpaid", startDate: "2028-02-20", endDate: "2028-03-05" })), ["SPAN_TOO_LONG"]);
});
test("a long absence is rejected alongside other errors", () => {
  assert.deepEqual(codes(req({ startDate: "2026-12-20", endDate: "2027-01-31" })), ["CROSSES_YEAR", "SPAN_TOO_LONG"]);
});
