## Allowed characters

A username may contain only these characters:

- the ASCII letters `a` to `z` and `A` to `Z`,
- the ASCII digits `0` to `9`,
- the three separators: period (`.`), underscore (`_`) and hyphen (`-`).

Any other character anywhere in the candidate produces `INVALID_CHARACTERS`. That includes spaces, tabs, accented letters such as `é`, letters from other scripts, emoji, the at sign, slashes, plus signs, apostrophes and every other punctuation mark. There is no attempt to transliterate accented letters into plain ones; the member is asked to choose a different name instead.

Letters of both cases are allowed and are kept as the member typed them. A member who registers `HollyHock` sees `HollyHock` on posts, and the profile address uses the same spelling. The display form is never rewritten by the signup service.

The character set is intentionally small. Profile addresses have to work in every email client and chat app that members paste them into, and several of those mangle anything outside plain ASCII. The old forum allowed spaces and apostrophes, which led to broken links and to support tickets about names like `Bob's Plot`. When the old members were migrated, they were asked to choose a new name the first time they logged in.

Support staff are regularly asked to allow a specific symbol, most often the plus sign or the ampersand for society names like `Smith & Sons`. The answer is no for member usernames. The character rule is checked after the length rule, so a 25-character name that also contains a space is reported as `TOO_LONG`, not as `INVALID_CHARACTERS`. Callers should not try to pre-filter characters themselves; the signup form sends every keystroke to the API and shows whatever code comes back.
