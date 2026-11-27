## Ampersands

The ampersand `&` is common in titles, especially in food, travel and business newsletters: "Salt & Pepper", "Profit & Loss", "Q&A with our editor". Treating it as a separator would lose meaning, so it is replaced by the word `and`, surrounded by separators. "Salt & Pepper" becomes `salt-and-pepper`, and "Q&A with our editor" becomes `q-and-a-with-our-editor`.

In other words, each `&` in the title behaves as if it were the text ` and ` with a space on each side. Because runs of separators collapse into a single hyphen, the extra spaces never produce double hyphens: "Salt & Pepper" and "Salt&Pepper" both become `salt-and-pepper`. An ampersand at the start or end of a title produces the word `and` at the start or end of the slug, so "& More" becomes `and-more`.

Only the plain ASCII ampersand (U+0026) is replaced. Other characters that look similar, such as the full-width ampersand used in East Asian text, are first turned into the ASCII ampersand by the compatibility normalisation described in the rules for letters and diacritics, and are then replaced like any other ampersand. Characters such as `+` or `@` have no special meaning and are treated as separators: "C++ Tips" becomes `c-tips`, and "Meet us @ the fair" becomes `meet-us-the-fair`.

Writers occasionally ask for other symbols to be spelled out, for example `%` as `percent` or `+` as `plus`. Those requests have been declined so far, because each additional rule makes slugs harder to predict, and the ampersand is by far the most common symbol in titles. If more symbols are added in the future, they will follow the same pattern as the ampersand and will be documented in this specification.

The replacement applies to every ampersand in the title, not only the first.
