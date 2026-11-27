## Letters and diacritics

Slugs contain only lower-case ASCII letters, digits and hyphens. Titles, however, are written in many languages, and a large share of Inkwell's publications are in French, German, Spanish, Portuguese and the Scandinavian languages, whose titles are full of accented letters. Simply dropping every non-ASCII letter would turn "Café crème" into a broken slug, so letters with diacritics are folded to their plain ASCII base letters first.

Folding works as follows. The title is first normalised to Unicode compatibility decomposition, with `title.normalize("NFKD")`. This splits a letter such as `é` into the base letter `e` followed by a combining acute accent, and also turns compatibility characters such as the ligature `ﬁ` into the plain letters `fi` and full-width letters into their ordinary forms. All combining marks in the range U+0300 to U+036F are then removed. After that, the text is converted to lower case with `toLowerCase`.

With these steps, "Café crème" becomes `cafe-creme`, "Über München" becomes `uber-munchen`, and "São Paulo" becomes `sao-paulo`. Upper-case accented letters are handled in the same way, so "ÉCOLE" becomes `ecole`.

The order of the steps matters for a small number of characters and must be followed exactly: normalise, remove combining marks, then lower-case. Doing it in a different order can leave stray marks behind for some characters, which would then be treated as separators.

Letters that do not decompose into an ASCII base letter plus combining marks are not transliterated. Inkwell does not maintain a transliteration table, because every attempt to do so produced results that native speakers of some language considered wrong. Such letters are treated like any other character that cannot appear in a slug, as described in the rules for separators and for non-Latin text.
