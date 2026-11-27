## Change history

Headline formatting has been part of Inkwell since the first version, but the rules have changed several times as the group added magazines and the copy desk refined the house style. The summary below covers changes to behaviour; internal refactorings are left out.

- v1.0: the first implementation upper-cased the first letter of the whole headline and left everything else as typed. Writers' inconsistent capitalisation showed through on every index page.
- v1.1: each word's first letter upper-cased. Letters after the first were still left as typed, so headlines typed in capitals stayed in capitals.
- v1.2: letters after the first lowered, which fixed all-capitals headlines but broke acronyms such as "BBQ" and "UK", which the copy desk flagged within an hour of release.
- v1.3: acronyms kept as typed, using the rule that a part with at least two letters and no lower-case letters is left alone.
- v1.4: whitespace normalisation added after a series of headlines pasted from a word processor showed double spaces and stray line breaks in the newsletter.
- v1.5: hyphenated words capitalised part by part, at the request of the travel magazine, whose headlines use many compound adjectives.
- v1.6: the function moved into a shared module used by both the server and the browser, ending a period in which the live preview and the published page disagreed.
- v2.0: the current version, specified in full in this document and reviewed line by line by the copy desk. It also removed a locale argument that had been passed through from the user's browser and caused differences between readers.

Proposals that were considered and rejected include a dictionary of brand names with special capitalisation, automatic detection of intentionally styled headlines, and a per-magazine configuration of the rules. The copy desk preferred a single fixed set of rules applied everywhere, with the lock flag as the escape hatch for exceptions.
