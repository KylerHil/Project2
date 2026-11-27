import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "./solution.ts";

test("a long slug is cut back to the last whole word", () => {
  const s = slugify("Ten Things I Learned Running a Bakery in the Middle of a Very Cold Winter");
  assert.equal(s, "ten-things-i-learned-running-a-bakery-in-the-middle-of-a");
});
test("a slug whose 60th character ends a word keeps exactly 60 characters", () => {
  const title = "Abcdefghijk Bcdefghijkl Cdefghijklm Defghijklmn Efghijklmnop More words";
  assert.equal(slugify(title), "abcdefghijk-bcdefghijkl-cdefghijklm-defghijklmn-efghijklmnop");
  assert.equal(slugify(title).length, 60);
});
test("a slug of exactly 60 characters is unchanged, one more character drops the last word", () => {
  const sixty = "abcdefghijk-bcdefghijkl-cdefghijklm-defghijklmn-efghijklmnop";
  assert.equal(slugify(sixty), sixty);
  assert.equal(slugify(sixty + "q"), "abcdefghijk-bcdefghijkl-cdefghijklm-defghijklmn");
});
test("a first word longer than 60 characters is cut at exactly 60", () => {
  const word = "supercalifragilisticexpialidocious".repeat(2);
  assert.equal(slugify(`${word} rocks`), word.slice(0, 60));
});
test("shortening applies after folding, apostrophes and ampersands", () => {
  assert.equal(
    slugify("Café crème: Über die Kunst des Kaffeetrinkens in São Paulo & München heute"),
    "cafe-creme-uber-die-kunst-des-kaffeetrinkens-in-sao-paulo",
  );
  assert.equal(
    slugify("The Complete Beginner's Guide to Sourdough Bread Baking at Home Kitchens!!!"),
    "the-complete-beginners-guide-to-sourdough-bread-baking-at",
  );
});
