## Trimming and required fields

Before any rule is applied, each field value is trimmed of leading and trailing whitespace. Every rule in this document works on the trimmed value, including the length limits and format checks. Trimming is done on a local copy; the input object is never changed.

After trimming, these fields are always required: `recipient`, `line1`, `city`, `postalCode` and `country`. If any of them is empty, the error for that field is `REQUIRED`, and no other check is made for that field. A value made only of spaces counts as empty.

Some fields are required only in certain situations, which the rules for those fields describe: `region` depends on the country, and `phone` depends on the shipping method. `line2` is never required.

Trimming exists because customers paste addresses from emails and contact cards, and the pasted text often carries trailing spaces or line breaks. Mobile keyboards also add a space after the last word. Before trimming was introduced, a postal code typed as `84601 ` was rejected as badly formatted, which led to a large number of support chats from customers who could not see anything wrong with what they had typed.

Only leading and trailing whitespace is removed. Spaces inside a value are kept as they are. That matters for postal codes in Canada and the Netherlands, where an inner space is part of the usual written form, and for address lines, where words are separated by spaces. Letter case is not changed by trimming. Rules that care about case say so explicitly.

The trimmed values are not returned. Callers that want to store a cleaned version of the address do their own trimming after validation succeeds. The order database keeps the original input for customer service, and the label printer trims values itself when it builds the label.

Whitespace means any character matched by `\s` in a JavaScript regular expression, which is also what `String.prototype.trim` removes.
