## Error handling

`toTitleCase` never throws. Every string is a valid input, including the empty string, strings consisting only of whitespace, strings without any letters, strings with unpaired surrogate halves left over from a bad import, and very long strings. If a headline contains something unexpected, the function still returns a best-effort display headline following the rules in this specification; it does not reject the input or return a sentinel value.

This matters because the function sits on the critical path of several user-facing features. The index pages of each magazine render dozens of headlines at once, and an exception in one of them would break the whole page. The newsletter builder formats several hundred headlines in a single run, and an exception would stop the send. The previous system did throw on certain malformed inputs, and an outage on a Sunday morning, caused by a headline containing a stray control character, is the reason this rule is stated so firmly.

The function does not validate headlines. It does not check for maximum length, profanity, missing words or anything else; those checks belong to the article editor, which shows warnings to the writer while they type. It also does not report what it changed. Callers that want to know whether formatting altered the headline compare the input and the output themselves.

Control characters other than whitespace, such as zero-width joiners or the byte-order mark, are not whitespace for the purpose of normalisation unless the `\s` pattern matches them. They are passed through unchanged like any other non-letter character. Zero-width spaces in particular are not matched by `\s` and therefore remain inside the word where they appear.

Because the input type is guaranteed by the TypeScript signature and by the API layer, the function does not need to check whether its argument is a string. Defensive code for `null`, `undefined` or numbers is unnecessary and should not be added, as it would never be exercised and would only make the module harder to read.
