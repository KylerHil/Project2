import { test } from "node:test";
import assert from "node:assert/strict";
import { extractCode } from "./extract.ts";

test("single fenced block", () => {
  const r = extractCode("Here you go:\n```ts\nexport const a = 1;\n```\nDone.");
  assert.deepEqual(r, { ok: true, code: "export const a = 1;", mode: "fenced" });
});

test("raw code without fences", () => {
  assert.deepEqual(extractCode("export const a = 1;\n"), { ok: true, code: "export const a = 1;", mode: "raw" });
});

test("multiple blocks fail", () => {
  const r = extractCode("```ts\na\n```\n```ts\nb\n```");
  assert.deepEqual(r, { ok: false, reason: "multiple_blocks" });
});

test("unclosed fence (truncated) fails", () => {
  assert.deepEqual(extractCode("```ts\nexport function f() {"), { ok: false, reason: "unclosed_fence" });
});

test("empty response fails", () => {
  assert.deepEqual(extractCode("   \n"), { ok: false, reason: "empty" });
});
