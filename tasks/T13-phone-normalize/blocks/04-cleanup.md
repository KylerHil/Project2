## Cleaning the raw input

The raw string is first cleaned. Leading and trailing whitespace is removed, and then every separator character is removed wherever it appears. The separators are: the ordinary space, the tab character, the hyphen-minus `-`, the full stop `.`, the forward slash `/`, and the opening and closing round brackets `(` and `)`. These are the characters that show up in real order data as visual grouping, as in `(415) 555-0132`, `030/901820` or `02 9374.4000`.

After separators have been removed, the remaining string may contain only ASCII digits and, in the first position only, a single plus sign. Any other character causes the function to return `null`. That includes letters of any alphabet, so vanity numbers such as `1-800-FLOWERS` and extensions written as `ext. 12` or `x12` are rejected. It also includes characters that some people use as separators but which we have chosen not to accept, such as the comma, the underscore and the non-breaking space; our data showed that those almost always indicate two numbers pasted into one field.

Full-width digits and digits from other scripts are not converted to ASCII digits. They count as "any other character" and lead to `null`. Shops that collect numbers in such scripts convert them before sending orders to us, and silently converting them here would hide bugs on the shop side.

If nothing is left after cleaning, or if only a plus sign is left, the result is `null`. An input made up entirely of separators, such as `"( ) -"`, is therefore treated the same as an empty string.

Separator removal never changes the meaning of the digits. Grouping is ignored entirely: `+44 20 7946 0018`, `+44 (20) 7946-0018` and `+44.20.7946.0018` are the same number and must produce the same result. Callers rely on this, because they compare normalised numbers to detect when two orders belong to the same customer.
