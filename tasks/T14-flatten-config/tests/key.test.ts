import { test } from "node:test";
import assert from "node:assert/strict";
import { flattenConfig } from "./solution.ts";

test("objects in a list use bracket indices", () => {
  assert.deepEqual(flattenConfig({ servers: [{ host: "a.internal", port: 80 }, { host: "b.internal", port: 81 }] }), {
    "servers[0].host": "a.internal",
    "servers[0].port": 80,
    "servers[1].host": "b.internal",
    "servers[1].port": 81,
  });
});
test("scalars in a list use bracket indices", () => {
  assert.deepEqual(flattenConfig({ ports: [80, 443] }), { "ports[0]": 80, "ports[1]": 443 });
});
test("lists inside lists chain brackets", () => {
  assert.deepEqual(flattenConfig({ matrix: [[1, 2], [3]] }), { "matrix[0][0]": 1, "matrix[0][1]": 2, "matrix[1][0]": 3 });
});
test("list under a nested object", () => {
  assert.deepEqual(flattenConfig({ upstream: { hosts: ["x", null] } }), { "upstream.hosts[0]": "x", "upstream.hosts[1]": null });
});
test("nested lists in list objects keep order", () => {
  const r = flattenConfig({ a: 1, routes: [{ path: "/", tags: ["web"] }], b: 2 });
  assert.deepEqual(Object.keys(r), ["a", "routes[0].path", "routes[0].tags[0]", "b"]);
});
