## Whitespace

Raw headlines often contain messy whitespace, and readers should never see it. Before anything else, `toTitleCase` normalises whitespace: leading and trailing whitespace is removed, and every run of one or more whitespace characters inside the headline is replaced by a single ordinary space (`" "`). This applies to spaces, tabs, line breaks and non-breaking spaces alike, so a headline pasted as `"Summer  Salads\n"` becomes `"Summer Salads"`. Whitespace means anything that the regular expression `\s` matches in JavaScript.

If the headline is empty or consists only of whitespace, the result is the empty string `""`. The function does not return a placeholder such as "Untitled"; the preview page shows its own placeholder when the display headline is empty.

Whitespace normalisation decides where the words are. After normalisation, the headline is a sequence of words separated by single spaces, and the capitalisation rules are applied to each word. A word is therefore never empty and never contains whitespace.

Whitespace is the only separator between words. Hyphens, slashes, dashes, commas, colons and other punctuation do not split a headline into words; they stay attached to the characters around them. A slash in `"Indoor/Outdoor"`, for example, is part of one word. Hyphens do split a word into parts, as described in the section on hyphenated words, but those parts remain one word.

No whitespace is ever added. If a writer typed `"Bread,Butter"` without a space after the comma, the display headline keeps it that way, because the copy desk prefers to fix such typos in the source rather than have the function guess. Likewise, the function does not remove spaces before punctuation, such as the space in `"Ready ?"`, other than collapsing a run of several spaces into one.
