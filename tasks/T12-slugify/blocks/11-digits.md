## Digits and numbers

Digits are kept in slugs exactly like letters. They are common in titles: list articles ("10 Books for Summer"), issue numbers ("Issue 42"), years ("Best of 2024") and version numbers ("What's new in 3.1"). The examples above become `10-books-for-summer`, `issue-42`, `best-of-2024` and `whats-new-in-3-1`.

Numbers are not interpreted in any way. Leading zeros stay (`Episode 007` becomes `episode-007`), large numbers are not reformatted, and digit grouping characters are treated as separators like any other punctuation, so `1,000 subscribers` becomes `1-000-subscribers`. Decimal points become hyphens, as described in the rules for separators. Negative numbers lose their minus sign, since a hyphen at the start of a slug is removed: `-5 degrees` becomes `5-degrees`.

Digits from other writing systems, such as Arabic-Indic digits or full-width digits, are handled by the compatibility normalisation step where possible. Full-width digits such as `１２３` decompose to the ASCII digits `123` and are kept. Digits that do not decompose to ASCII digits, such as the Arabic-Indic `٣`, are separators.

Superscript and subscript digits are also turned into ordinary digits by compatibility normalisation, so `H₂O explained` becomes `h2o-explained` and `E = mc²` becomes `e-mc2`. Fractions such as `½` decompose into a digit, a fraction slash and another digit, and the fraction slash is a separator, so `½ price` becomes `1-2-price`. These results follow from the general rules and need no special handling, but they are mentioned here because they come up regularly in support questions.

A title consisting only of digits produces a slug consisting only of digits, which is valid. The publishing service never confuses such slugs with numeric article ids, because ids are not used in public addresses.
