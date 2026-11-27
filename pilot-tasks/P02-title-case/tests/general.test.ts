import { test } from "node:test";
import assert from "node:assert/strict";
import { toTitleCase } from "./solution.ts";

// General tests never put a short word (a, an, the, and, but, or, for, nor, of, on, in, at, to, by)
// between two other words; that behaviour belongs to the key tests.
test("capitalises lower-case words", () => {
  assert.equal(toTitleCase("summer salads"), "Summer Salads");
});
test("lowers letters after the first", () => {
  assert.equal(toTitleCase("bEsT bAkErIeS"), "Best Bakeries");
  assert.equal(toTitleCase("McDonald iPhone"), "Mcdonald Iphone");
});
test("collapses and trims whitespace", () => {
  assert.equal(toTitleCase("  summer  salads\t\tnear   york\n"), "Summer Salads Near York");
});
test("empty and whitespace-only input give the empty string", () => {
  assert.equal(toTitleCase(""), "");
  assert.equal(toTitleCase(" \t\n "), "");
});
test("hyphenated words are capitalised part by part", () => {
  assert.equal(toTitleCase("farm-fresh four-star-rated cafes"), "Farm-Fresh Four-Star-Rated Cafes");
});
test("acronyms of two or more capitals are kept", () => {
  assert.equal(toTitleCase("BBQ season NYC"), "BBQ Season NYC");
  assert.equal(toTitleCase("best MP3 players"), "Best MP3 Players");
});
test("acronyms are checked per hyphen part", () => {
  assert.equal(toTitleCase("COVID-19 recovery X-RAY clinics"), "COVID-19 Recovery X-RAY Clinics");
  assert.equal(toTitleCase("covid-19 recovery"), "Covid-19 Recovery");
});
test("possessive acronym with a lower-case letter is capitalised normally", () => {
  assert.equal(toTitleCase("NYC's hidden bars"), "Nyc's Hidden Bars");
});
test("letters after an apostrophe are lowered", () => {
  assert.equal(toTitleCase("don't miss chef's o'brien"), "Don't Miss Chef's O'brien");
});
test("parts starting with a non-letter are only lowered", () => {
  assert.equal(toTitleCase("1990S (Draft) $5 lunches"), "1990s (draft) $5 Lunches");
});
test("punctuation, accents and emoji pass through", () => {
  assert.equal(toTitleCase("église visits: fish & chips! 🍕 pizza week"), "Église Visits: Fish & Chips! 🍕 Pizza Week");
});
test("formatting is idempotent", () => {
  const once = toTitleCase("  farm-fresh  BBQ  ideas, don't wait ");
  assert.equal(once, "Farm-Fresh BBQ Ideas, Don't Wait");
  assert.equal(toTitleCase(once), once);
});
