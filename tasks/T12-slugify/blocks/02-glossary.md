## Glossary

- **Title**: the headline of an article as typed by the writer in the editor, or as found in an imported archive. It is an arbitrary string and may contain any Unicode characters, including punctuation, emoji, accented letters and scripts other than Latin.
- **Slug**: the URL-safe string derived from a title and used in the article's public address. A slug consists only of lower-case ASCII letters `a` to `z`, digits `0` to `9`, and hyphens.
- **Word**: in a slug, a maximal run of letters and digits between hyphens, or between a hyphen and the start or end of the slug. For example, the slug `top-10-tips` has the three words `top`, `10` and `tips`.
- **Separator**: any character of the title that cannot appear in a slug and does not have a special rule of its own. Separators become hyphens between words.
- **Diacritic**: a mark added to a letter, such as the accent in `é`, the umlaut in `ü` or the cedilla in `ç`. Inkwell removes diacritics from letters that have a plain ASCII base letter.
- **Combining mark**: a Unicode code point that modifies the preceding character, used to represent diacritics in decomposed form. The combining diacritical marks block runs from U+0300 to U+036F.
- **Publication**: a newsletter or magazine hosted on Inkwell, with its own subdomain. Slugs only need to be unique within one publication, and uniqueness is handled outside this function.
- **Editor preview**: the small line under the title field in the editor that shows the address the article will get, updated on every keystroke.
- **Fallback slug**: the fixed slug `untitled`, used when a title produces no letters or digits at all.
- **Import tool**: the service that brings archives of existing articles into Inkwell from other platforms, computing a slug for each imported article from its title.
