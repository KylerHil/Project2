import { test } from "node:test";
import assert from "node:assert/strict";
import { checkUsername } from "./solution.ts";

// General tests never rely on periods when comparing against `taken`; that belongs to the key tests.
const code = (name: string, taken: readonly string[] = []) => checkUsername(name, taken).code;

test("a valid unused name is available", () => {
  assert.deepEqual(checkUsername("tomato_grower", ["pea-pod", "basil99"]), { available: true, code: "OK" });
});
test("length limits are 3 to 20 characters", () => {
  assert.equal(code("ab"), "TOO_SHORT");
  assert.equal(code(""), "TOO_SHORT");
  assert.equal(code("abc"), "OK");
  assert.equal(code("a".repeat(20)), "OK");
  assert.equal(code("a".repeat(21)), "TOO_LONG");
});
test("characters outside letters, digits, period, underscore and hyphen are rejected", () => {
  assert.equal(code("rose garden"), "INVALID_CHARACTERS");
  assert.equal(code("rosé"), "INVALID_CHARACTERS");
  assert.equal(code("ivy@home"), "INVALID_CHARACTERS");
  assert.equal(code(" ivy"), "INVALID_CHARACTERS");
});
test("names must start with a letter", () => {
  assert.equal(code("9lives"), "INVALID_START");
  assert.equal(code("_fern"), "INVALID_START");
  assert.equal(code(".fern"), "INVALID_START");
});
test("names must end with a letter or digit", () => {
  assert.equal(code("fern_"), "INVALID_END");
  assert.equal(code("fern."), "INVALID_END");
  assert.equal(code("fern7"), "OK");
});
test("two separators in a row are rejected", () => {
  assert.equal(code("moss__man"), "CONSECUTIVE_SEPARATORS");
  assert.equal(code("moss.-man"), "CONSECUTIVE_SEPARATORS");
  assert.equal(code("moss.man_and-co"), "OK");
});
test("reserved words are rejected regardless of letter case", () => {
  assert.equal(code("admin"), "RESERVED");
  assert.equal(code("Support"), "RESERVED");
  assert.equal(code("FERNPOST"), "RESERVED");
  assert.equal(code("admin2"), "OK");
});
test("an exact match with an existing name is taken", () => {
  assert.deepEqual(checkUsername("hollyhock", ["daisy", "hollyhock"]), { available: false, code: "TAKEN" });
});
test("checks are reported in the documented order", () => {
  assert.equal(code("9_"), "TOO_SHORT");
  assert.equal(code("9 lives"), "INVALID_CHARACTERS");
  assert.equal(code("_fern_"), "INVALID_START");
  assert.equal(code("root", ["root"]), "RESERVED");
});
test("a name similar to but different from existing ones is available", () => {
  assert.equal(code("hollyhock2", ["hollyhock", "hollyhock-1"]), "OK");
});
test("empty taken list and legacy entries are handled", () => {
  assert.equal(code("sweetpea", []), "OK");
  assert.equal(code("sweetpea", ["9 old name!", "", "x"]), "OK");
});
test("inputs are not modified", () => {
  const taken = Object.freeze(["daisy", "hollyhock"]);
  assert.equal(checkUsername("daisy", taken).code, "TAKEN");
  assert.deepEqual([...taken], ["daisy", "hollyhock"]);
});
