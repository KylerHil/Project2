import { test } from "node:test";
import assert from "node:assert/strict";
import { latencyReport } from "./solution.ts";
import type { Sample } from "./reference.ts";
const s = (p: Partial<Sample>): Sample => ({ method: "GET", route: "/v2/orders", durationMs: 100, status: 200, synthetic: false, ...p });
const durations = (ds: number[], p: Partial<Sample> = {}) => ds.map((d) => s({ ...p, durationMs: d }));

// Every endpoint in these tests ends up with an odd number of included samples.
test("empty input gives an empty report", () => {
  assert.deepEqual(latencyReport([]), []);
});
test("single endpoint statistics", () => {
  assert.deepEqual(latencyReport(durations([120, 40, 75])), [
    { endpoint: "GET /v2/orders", count: 3, minMs: 40, maxMs: 120, medianMs: 75 },
  ]);
});
test("a single sample is its own min, max and median", () => {
  assert.deepEqual(latencyReport([s({ durationMs: 33.5 })]), [
    { endpoint: "GET /v2/orders", count: 1, minMs: 33.5, maxMs: 33.5, medianMs: 33.5 },
  ]);
});
test("method is upper-cased and trailing slashes are removed from the route", () => {
  const out = latencyReport([s({ method: "get", route: "/v2/orders/" }), s({ method: "Get", route: "/v2/orders" }), s({ route: "/v2/orders//", durationMs: 300 })]);
  assert.deepEqual(out, [{ endpoint: "GET /v2/orders", count: 3, minMs: 100, maxMs: 300, medianMs: 100 }]);
});
test("root route keeps its slash and route case is preserved", () => {
  const out = latencyReport([s({ route: "/", durationMs: 5 }), s({ route: "/Docs", durationMs: 7 }), s({ route: "/docs", durationMs: 9 })]);
  assert.deepEqual(out, [
    { endpoint: "GET /", count: 1, minMs: 5, maxMs: 5, medianMs: 5 },
    { endpoint: "GET /Docs", count: 1, minMs: 7, maxMs: 7, medianMs: 7 },
    { endpoint: "GET /docs", count: 1, minMs: 9, maxMs: 9, medianMs: 9 },
  ]);
});
test("different methods on the same route are separate endpoints", () => {
  const out = latencyReport([...durations([10, 20, 30]), s({ method: "POST", durationMs: 500 })]);
  assert.deepEqual(out.map((r) => r.endpoint), ["GET /v2/orders", "POST /v2/orders"]);
});
test("synthetic probe samples are excluded", () => {
  const out = latencyReport([...durations([10, 20, 30]), s({ synthetic: true, durationMs: 1 }), s({ synthetic: true, durationMs: 9000 })]);
  assert.deepEqual(out, [{ endpoint: "GET /v2/orders", count: 3, minMs: 10, maxMs: 30, medianMs: 20 }]);
});
test("aborted requests (status 0) are excluded but error statuses count", () => {
  const out = latencyReport([s({ status: 0, durationMs: 30000 }), s({ status: 503, durationMs: 900 }), s({ status: 404, durationMs: 4 }), s({ status: 201, durationMs: 50 })]);
  assert.deepEqual(out, [{ endpoint: "GET /v2/orders", count: 3, minMs: 4, maxMs: 900, medianMs: 50 }]);
});
test("negative and non-finite durations are excluded, zero is kept", () => {
  const out = latencyReport([s({ durationMs: -3 }), s({ durationMs: Number.NaN }), s({ durationMs: Infinity }), ...durations([0, 8, 2])]);
  assert.deepEqual(out, [{ endpoint: "GET /v2/orders", count: 3, minMs: 0, maxMs: 8, medianMs: 2 }]);
});
test("endpoints with no included samples are omitted", () => {
  const out = latencyReport([s({ route: "/health", synthetic: true }), s({ route: "/v2/ping", status: 0 })]);
  assert.deepEqual(out, []);
});
test("rows are sorted by count descending, then endpoint ascending", () => {
  const out = latencyReport([
    ...durations([1], { route: "/b" }),
    ...durations([1, 2, 3], { route: "/z" }),
    ...durations([1], { route: "/a" }),
    ...durations([1, 2, 3], { route: "/m" }),
    ...durations([1, 2, 3, 4, 5], { route: "/q" }),
  ]);
  assert.deepEqual(out.map((r) => r.endpoint), ["GET /q", "GET /m", "GET /z", "GET /a", "GET /b"]);
});
test("durations are not rounded", () => {
  const out = latencyReport(durations([1.25, 0.5, 2.75]));
  assert.deepEqual(out, [{ endpoint: "GET /v2/orders", count: 3, minMs: 0.5, maxMs: 2.75, medianMs: 1.25 }]);
});
test("does not mutate its input", () => {
  const input = Object.freeze(durations([30, 10, 20]).map((x) => Object.freeze(x)));
  const out = latencyReport(input);
  assert.equal(out[0]!.medianMs, 20);
  assert.deepEqual(input.map((x) => x.durationMs), [30, 10, 20]);
});
