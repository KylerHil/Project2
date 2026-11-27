import { test } from "node:test";
import assert from "node:assert/strict";
import { toTitleCase } from "./solution.ts";

test("short words in the middle stay lower case", () => {
  assert.equal(toTitleCase("the lord of the rings"), "The Lord of the Rings");
  assert.equal(toTitleCase("war and peace"), "War and Peace");
});
test("short words typed with a capital are lowered in the middle", () => {
  assert.equal(toTitleCase("Bread And Butter For Beginners"), "Bread and Butter for Beginners");
});
test("short words at the start and end are capitalised", () => {
  assert.equal(toTitleCase("a place to start"), "A Place to Start");
  assert.equal(toTitleCase("what dreams are made of"), "What Dreams Are Made Of");
});
test("every listed short word is lowered between other words", () => {
  assert.equal(
    toTitleCase("x a an the and but or for nor of on in at to by y"),
    "X a an the and but or for nor of on in at to by Y",
  );
});
test("first and last positions are found after whitespace normalisation", () => {
  assert.equal(toTitleCase("  the   cat\tin  the hat \n"), "The Cat in the Hat");
});
