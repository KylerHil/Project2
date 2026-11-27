import { test } from "node:test";
import assert from "node:assert/strict";
import { validateLeaveRequest } from "./solution.ts";
import type { LeavePolicy, LeaveRequest } from "./reference.ts";
// General tests never use requests longer than 10 days; request length belongs to the key tests.
const basePolicy: LeavePolicy = { allowedTypes: ["annual", "sick", "unpaid", "parental"], minNoticeDays: 14, payrollLockedThrough: "2026-02-27" };
const req = (p: Partial<LeaveRequest>): LeaveRequest => ({
  id: "r1", employeeId: "e1", type: "annual", startDate: "2026-04-06", endDate: "2026-04-10", halfDay: false, submittedOn: "2026-03-01", ...p,
});
const codes = (r: LeaveRequest, p: Partial<LeavePolicy> = {}) =>
  validateLeaveRequest(r, { ...basePolicy, ...p }).map((e) => e.code).sort();

test("a valid request has no errors", () => {
  assert.deepEqual(validateLeaveRequest(req({}), basePolicy), []);
});
test("invalid dates return only INVALID_DATE", () => {
  for (const bad of ["2026-02-29", "2026-04-31", "2026-13-01", "2026-3-09", ""]) {
    assert.deepEqual(codes(req({ startDate: bad, type: "parental" }), { allowedTypes: [] }), ["INVALID_DATE"]);
  }
  assert.deepEqual(codes(req({ submittedOn: "2026-02-30" })), ["INVALID_DATE"]);
});
test("leap day in a leap year is valid", () => {
  assert.deepEqual(codes(req({ type: "sick", startDate: "2028-02-29", endDate: "2028-03-02", submittedOn: "2028-03-05" })), []);
});
test("end before start returns only END_BEFORE_START", () => {
  assert.deepEqual(codes(req({ startDate: "2026-04-10", endDate: "2026-04-06", halfDay: true }), { allowedTypes: [] }), ["END_BEFORE_START"]);
});
test("single-day request is fine", () => {
  assert.deepEqual(codes(req({ startDate: "2026-04-06", endDate: "2026-04-06" })), []);
});
test("type not in policy is reported", () => {
  assert.deepEqual(codes(req({ type: "unpaid" }), { allowedTypes: ["annual", "sick"] }), ["TYPE_NOT_ALLOWED"]);
});
test("notice: exact notice passes, one day less fails", () => {
  assert.deepEqual(codes(req({ submittedOn: "2026-03-23" })), []);
  assert.deepEqual(codes(req({ submittedOn: "2026-03-24" })), ["INSUFFICIENT_NOTICE"]);
  assert.deepEqual(codes(req({ type: "unpaid", submittedOn: "2026-04-01" })), ["INSUFFICIENT_NOTICE"]);
});
test("sick and parental leave are exempt from notice", () => {
  assert.deepEqual(codes(req({ type: "sick", submittedOn: "2026-04-09" })), []);
  assert.deepEqual(codes(req({ type: "parental", submittedOn: "2026-04-06" })), []);
});
test("zero notice still rejects backdated annual leave", () => {
  assert.deepEqual(codes(req({ submittedOn: "2026-04-06" }), { minNoticeDays: 0 }), []);
  assert.deepEqual(codes(req({ submittedOn: "2026-04-07" }), { minNoticeDays: 0 }), ["INSUFFICIENT_NOTICE"]);
});
test("half day must be a single date", () => {
  assert.deepEqual(codes(req({ halfDay: true })), ["HALF_DAY_MULTI_DAY"]);
  assert.deepEqual(codes(req({ halfDay: true, endDate: "2026-04-06" })), []);
});
test("payroll lock compares the start date inclusively", () => {
  assert.deepEqual(codes(req({ type: "sick", startDate: "2026-02-27", endDate: "2026-03-02" })), ["PERIOD_LOCKED"]);
  assert.deepEqual(codes(req({ type: "sick", startDate: "2026-02-28", endDate: "2026-03-02" })), []);
  assert.deepEqual(codes(req({ type: "sick", startDate: "2026-01-05", endDate: "2026-01-05" }), { payrollLockedThrough: null }), []);
});
test("crossing the year is reported", () => {
  assert.deepEqual(codes(req({ startDate: "2026-12-29", endDate: "2027-01-02", submittedOn: "2026-11-01" })), ["CROSSES_YEAR"]);
});
test("independent errors are reported together, each once", () => {
  const r = req({ type: "unpaid", startDate: "2026-02-20", endDate: "2026-02-23", halfDay: true, submittedOn: "2026-02-25" });
  assert.deepEqual(codes(r, { allowedTypes: ["annual"] }), ["HALF_DAY_MULTI_DAY", "INSUFFICIENT_NOTICE", "PERIOD_LOCKED", "TYPE_NOT_ALLOWED"]);
});
test("does not mutate inputs and returns plain objects", () => {
  const p = Object.freeze({ ...basePolicy, allowedTypes: Object.freeze(["sick"] as const) });
  const out = validateLeaveRequest(Object.freeze(req({})), p as LeavePolicy);
  assert.deepEqual(out.map((e) => Object.keys(e).sort()), [["code", "message"]]);
});
