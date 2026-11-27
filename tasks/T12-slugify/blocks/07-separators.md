## Separators and hyphens

After diacritics are folded, the text is lower-cased, apostrophes are removed and ampersands are replaced, every character that is not a lower-case ASCII letter `a` to `z` or a digit `0` to `9` is a separator. This includes spaces, tabs and line breaks, all punctuation, symbols, emoji, and any letters that remain outside the ASCII range.

Each maximal run of consecutive separators is replaced by a single hyphen. "Hello,  World!" becomes `hello-world`, with one hyphen for the comma and the two spaces together, and no hyphen for the exclamation mark at the end, which is removed by the rule for leading and trailing hyphens. Hyphens that already appear in the title are separators too, so "Well-Known Facts" becomes `well-known-facts`, and "A -- B" becomes `a-b`.

As a result, a slug never contains two consecutive hyphens, and every hyphen in a slug sits between two words. This is what makes slugs easy to read and easy to type, and it also means a slug can always be split back into its words with a simple `split("-")`.

Underscores, dots and slashes are separators like any other punctuation. "node_modules explained" becomes `node-modules-explained`, "Version 2.0 is here" becomes `version-2-0-is-here`, and "Before/After" becomes `before-after`. Some writers would prefer dots to be kept in version numbers, but dots in the path of an address confuse some link checkers and older email clients, so they are never kept.

A regular expression such as `/[^a-z0-9]+/g` applied to the prepared text is the simplest correct implementation of this rule. Because the earlier steps have already lower-cased the text and removed diacritics, there is no need for case-insensitive matching or Unicode property escapes here.
