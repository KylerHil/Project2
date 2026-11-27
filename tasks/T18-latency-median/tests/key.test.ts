import { test } from "node:test";
import assert from "node:assert/strict";
import { latencyReport } from "./solution.ts";
import type { Sample } from "./reference.ts";
const s = (p: Partial<Sample>): Sample => ({ method: "GET", route: "/v2/orders", durationMs: 100, status: 200, synthetic: false, ...p });
const durations = (ds: number[], p: Partial<Sample> = {}) => ds.map((d) => s({ ...p, durationMs: d }));

test("four samples report the lower middle value", () => {
  assert.deepEqual(latencyReport(durations([12, 30, 41, 90])), [
    { endpoint: "GET /v2/orders", count: 4, minMs: 12, maxMs: 90, medianMs: 30 },
  ]);
});
test("two samples report the smaller one", () => {
  assert.equal(latencyReport(durations([15, 8]))[0]!.medianMs, 8);
});
test("unsorted even input uses sorted order", () => {
  assert.equal(latencyReport(durations([400, 100, 300, 200, 600, 500]))[0]!.medianMs, 300);
});
test("count becomes even after exclusions", () => {
  const out = latencyReport([...durations([10, 50, 20, 70]), s({ synthetic: true, durationMs: 30 }), s({ status: 0, durationMs: 40 })]);
  assert.deepEqual(out, [{ endpoint: "GET /v2/orders", count: 4, minMs: 10, maxMs: 70, medianMs: 20 }]);
});
test("even and odd endpoints in one report", () => {
  const out = latencyReport([...durations([5, 7, 9], { route: "/a" }), ...durations([1, 2], { route: "/b" })]);
  assert.deepEqual(out.map((r) => [r.endpoint, r.medianMs]), [["GET /a", 7], ["GET /b", 1]]);
});
