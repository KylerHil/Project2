import { test } from "node:test";
import assert from "node:assert/strict";
import { flattenConfig } from "./solution.ts";
import type { ConfigObject } from "./reference.ts";
// General tests never contain non-empty lists; list element keys belong to the key tests.
function deepFreeze<T>(o: T): T {
  if (o !== null && typeof o === "object") {
    for (const v of Object.values(o)) deepFreeze(v);
    Object.freeze(o);
  }
  return o;
}
const flat = (doc: ConfigObject) => flattenConfig(deepFreeze(doc));

test("top-level scalars are copied unchanged", () => {
  assert.deepEqual(flat({ region: "eu-west", replicas: 3 }), { region: "eu-west", replicas: 3 });
});
test("nested object keys are joined with a full stop", () => {
  assert.deepEqual(flat({ database: { primary: { host: "db1.internal", port: 5432 } } }), {
    "database.primary.host": "db1.internal",
    "database.primary.port": 5432,
  });
});
test("sibling objects produce independent keys", () => {
  assert.deepEqual(flat({ cache: { ttl: 60, size: 1000 }, queue: { ttl: 30 } }), { "cache.ttl": 60, "cache.size": 1000, "queue.ttl": 30 });
});
test("scalar types are preserved exactly", () => {
  assert.deepEqual(flat({ a: { s: "true", z: "0042", e: "", n: -1.5, zero: 0, b: false, u: null } }), {
    "a.s": "true", "a.z": "0042", "a.e": "", "a.n": -1.5, "a.zero": 0, "a.b": false, "a.u": null,
  });
});
test("keys with spaces and other characters are kept verbatim", () => {
  assert.deepEqual(flat({ "Pool Settings": { "Max Connections": 20, "retry-after": 5, "größe": 1 } }), {
    "Pool Settings.Max Connections": 20, "Pool Settings.retry-after": 5, "Pool Settings.größe": 1,
  });
});
test("empty objects contribute nothing, at any depth", () => {
  assert.deepEqual(flat({ features: {}, region: "eu-west" }), { region: "eu-west" });
  assert.deepEqual(flat({ a: { b: {}, c: {} } }), {});
  assert.deepEqual(flat({}), {});
});
test("empty lists contribute nothing", () => {
  assert.deepEqual(flat({ servers: [], deep: { tags: [] }, ok: true }), { ok: true });
});
test("keys containing a full stop are rejected with the key in the message", () => {
  assert.throws(() => flat({ settings: { "db.host": "x" } }), /db\.host/);
  assert.throws(() => flat({ "a.b": 1 }), /a\.b/);
  assert.throws(() => flat({ settings: { "bad.key": {} } }), /bad\.key/);
});
test("empty keys are rejected", () => {
  assert.throws(() => flat({ settings: { "": 1 } }), Error);
});
test("non-finite numbers are rejected with the flattened key in the message", () => {
  assert.throws(() => flattenConfig({ limits: { rate: Infinity } }), /limits\.rate/);
  assert.throws(() => flattenConfig({ limits: { burst: NaN } }), /limits\.burst/);
  assert.throws(() => flattenConfig({ x: -Infinity }), /x/);
});
test("undefined properties are skipped silently", () => {
  const doc = { a: 1, b: undefined, c: { d: undefined, e: 2 } } as unknown as ConfigObject;
  assert.deepEqual(flat(doc), { a: 1, "c.e": 2 });
});
test("keys are emitted in depth-first order", () => {
  const r = flat({ name: "billing", database: { host: "db1", port: 5432 }, debug: false, z: { y: { x: 1 }, w: 2 } });
  assert.deepEqual(Object.keys(r), ["name", "database.host", "database.port", "debug", "z.y.x", "z.w"]);
});
test("result is a new object and input is untouched", () => {
  const doc = deepFreeze({ a: { b: 1 } });
  const r = flattenConfig(doc);
  r["extra"] = 1;
  assert.deepEqual(doc, { a: { b: 1 } });
  assert.deepEqual(flattenConfig(doc), { "a.b": 1 });
});
