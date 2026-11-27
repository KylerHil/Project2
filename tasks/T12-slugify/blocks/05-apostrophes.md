## Apostrophes

Apostrophes inside words are removed without leaving a separator. A title such as "Don't Panic" becomes `dont-panic`, and "The Writer's Guide" becomes `the-writers-guide`. Without this rule, apostrophes would be treated like other punctuation and produce slugs such as `don-t-panic` and `the-writer-s-guide`, which writers consistently described as ugly in feedback, and which also split ordinary words into meaningless fragments.

Two characters count as apostrophes: the ASCII apostrophe `'` (U+0027) and the typographic right single quotation mark `’` (U+2019). The editor automatically converts typed apostrophes into the typographic form, while titles from imported archives and from the API usually contain the ASCII form, so both must be handled in the same way. Other quotation marks, such as the left single quotation mark `‘` (U+2018), double quotes, and backticks, are not apostrophes and are treated as separators.

Removal happens before separators are collapsed into hyphens, so an apostrophe at the start or end of a word simply disappears. A title such as "'Tis the Season" becomes `tis-the-season`, and "Readers' Letters" becomes `readers-letters`. When an apostrophe stands alone between spaces, as in "Rock ' Roll", removing it leaves two spaces, which then become a single hyphen like any other run of separators: `rock-roll`.

The rule is applied after diacritics have been folded and the text has been lower-cased, but the order does not change the result for apostrophes, since folding and lower-casing never create or remove them. Implementations may apply it at any point before separators are handled.

Apostrophes are the only punctuation characters that are removed without a trace. Every other punctuation character either has its own rule or is treated as a separator.
