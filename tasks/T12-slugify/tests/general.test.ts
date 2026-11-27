import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "./solution.ts";

// Every expected slug here is well under 60 characters.
const check = (title: string, expected: string) => {
  const s = slugify(title);
  assert.equal(s, expected, `slugify(${JSON.stringify(title)})`);
  assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/);
};

test("lower-cases and joins words with hyphens", () => {
  check("Ten Things I Learned", "ten-things-i-learned");
  check("HELLO World", "hello-world");
});
test("folds diacritics to ASCII", () => {
  check("Café crème", "cafe-creme");
  check("Über München", "uber-munchen");
  check("ÉCOLE", "ecole");
  check("São Paulo", "sao-paulo");
});
test("compatibility characters are decomposed", () => {
  check("ﬁnal ﬂight", "final-flight");
  check("Ｆｕｌｌ １２３", "full-123");
  check("H₂O explained", "h2o-explained");
  check("½ price", "1-2-price");
});
test("both apostrophes are removed without a hyphen", () => {
  check("Don't Panic", "dont-panic");
  check("The Writer’s Guide", "the-writers-guide");
  check("'Tis the Season", "tis-the-season");
  check("Rock ' Roll", "rock-roll");
  check("‘Quoted’ text", "quoted-text");
});
test("ampersands become the word and", () => {
  check("Salt & Pepper", "salt-and-pepper");
  check("Salt&Pepper", "salt-and-pepper");
  check("Q&A with our editor", "q-and-a-with-our-editor");
  check("& More", "and-more");
  check("R&D & Ops", "r-and-d-and-ops");
  check("Fish ＆ Chips", "fish-and-chips");
});
test("runs of separators collapse to one hyphen", () => {
  check("Hello,  World!", "hello-world");
  check("Well-Known Facts", "well-known-facts");
  check("A -- B", "a-b");
  check("node_modules explained", "node-modules-explained");
  check("Before/After", "before-after");
  check("C++ Tips", "c-tips");
  check("Meet us @ the fair", "meet-us-the-fair");
});
test("edge hyphens are removed", () => {
  check("\"Why We Moved\" — Part 2", "why-we-moved-part-2");
  check("...and then it rained", "and-then-it-rained");
  check("Launch day! 🚀", "launch-day");
  check("  (Draft) Spring issue  ", "draft-spring-issue");
  check("-5 degrees", "5-degrees");
});
test("digits are kept as they are", () => {
  check("Episode 007", "episode-007");
  check("Version 2.0 is here", "version-2-0-is-here");
  check("1,000 subscribers", "1-000-subscribers");
  check("What's new in 3.1", "whats-new-in-3-1");
});
test("non-Latin scripts and unfolded letters are separators", () => {
  check("Москва 2024 recap", "2024-recap");
  check("東京 Travel Notes", "travel-notes");
  check("Straße", "stra-e");
  check("Ørsted", "rsted");
});
test("titles without letters or digits give the fallback", () => {
  for (const t of ["", "   ", "🎉🎉🎉", "???", "Москва", "--", "'’"]) check(t, "untitled");
});
test("a single surviving character is not replaced by the fallback", () => {
  check("A", "a");
  check("#1", "1");
});
test("never throws on unusual strings", () => {
  check("tab\there\nnew\u0000line", "tab-here-new-line");
  check("bad \uD800 surrogate", "bad-surrogate");
});
