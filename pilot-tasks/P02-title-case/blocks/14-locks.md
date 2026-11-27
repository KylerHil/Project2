## Locked headlines

Some headlines must not be reformatted at all. Brand names with unusual capitalisation, deliberately playful lower-case headlines for the culture magazine's poetry column, and headlines quoting a song or book title exactly as it was published all fall into this category. For these, editors set the lock flag on the article, and every caller then uses the raw headline as the display headline without calling `toTitleCase`.

The lock is entirely the caller's concern. The function has no parameter for it and must not try to detect headlines that "look" intentionally styled. An earlier prototype tried to guess, leaving headlines alone when they contained any mixed-case word, but it guessed wrong often enough that the copy desk asked for the guessing to be removed and replaced with an explicit flag.

Locked headlines still go through whitespace clean-up in the article editor, which trims leading and trailing spaces on save, but they do not have internal runs of spaces collapsed. That clean-up is implemented in the editor and is unrelated to this function.

When an editor removes the lock from an article, the publishing service recomputes the display headline by calling `toTitleCase` on the raw headline, as for any other save. There is no memory of what the display headline was before the lock was set.

About two percent of articles are locked. The copy desk reviews the list of locked articles every quarter, because writers sometimes lock a headline to work around a formatting bug that has since been fixed, and unlocking those articles keeps the archive consistent.

Locking is also used during investigations. When the copy desk reports that a headline was formatted wrongly, the on-call developer first checks whether the article is locked, since a locked article shows its raw headline and the problem then lies with the raw text rather than with this function. That simple check resolves a surprising share of reports.
