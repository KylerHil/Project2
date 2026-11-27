## Supported countries

Parcelly delivers to five countries, and `normalizePhone` supports exactly those five. The table below is the complete list. It should be written into the module as a constant object keyed by the upper-case country code, so that adding a country later is a one-line change that is easy to review.

| Country | Code | Calling code | Trunk prefix | NSN length |
|---|---|---|---|---|
| United States | `US` | `1` | `1` | exactly 10 |
| Canada | `CA` | `1` | `1` | exactly 10 |
| United Kingdom | `GB` | `44` | `0` | exactly 10 |
| Germany | `DE` | `49` | `0` | 7 to 11 inclusive |
| Australia | `AU` | `61` | `0` | exactly 9 |

The lengths are lengths of the national significant number only, measured after the calling code and any trunk prefix have been taken off. They are simplified compared with the full numbering plans of these countries, and that simplification is intentional: we want one easy rule per country that covers the subscriber numbers our customers actually give us, not a complete model of every service number and legacy range.

The calling codes in the table do not overlap as prefixes: no calling code is the beginning of another. That means that when the function reads a calling code from the start of a digit string it can simply test each distinct calling code in the table, and at most one of them can match. Because the United States and Canada share calling code `1`, there are four distinct calling codes in total. A number in international format whose digits do not start with one of these four calling codes is not supported and produces `null`, even if it is a perfectly valid number in some other country.

Nothing outside this table is recognised. In particular there is no fallback to a generic rule for unknown countries, and the function does not try to infer a country from the length of the number or from its first digits.
