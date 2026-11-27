## Testing

The function is covered by unit tests written with the built-in `node:test` runner and `node:assert/strict`. Each test calls `slugify` with a title and compares the result with the expected slug using `assert.equal`. No mocking is needed, because the function is pure and depends on nothing but its argument.

Most tests are organised as small tables of title and expected slug pairs, one table per rule, so that adding a case for a newly reported title is a one-line change. The tables use real titles from Inkwell publications wherever possible, with the writer's permission, because real titles contain combinations of punctuation, accents and emoji that nobody would invent for a test.

The suite covers each rule separately. Among other things, it tests lower-casing, folding of accented letters in several languages, compatibility characters such as ligatures and full-width forms, both kinds of apostrophe, ampersands at the start, in the middle and at the end of a title, runs of mixed separators, edge hyphens, digits and decimal points, letters that are not folded, scripts other than Latin, emoji, the fallback slug, and the empty title.

In addition to exact expected values, a shared helper checks the general format guarantee for every result: only `a` to `z`, `0` to `9` and hyphens, no hyphen at either end, and no two consecutive hyphens. This helper has caught several bugs in the past where a new rule produced the right slug for its own test cases but broke the format for others.

The same test suite runs in Node.js for the server and in the editor's browser test pipeline, against the same compiled module, so that the editor preview and the published address can never disagree. When a writer reports an unexpected slug, the title is added to the relevant table as a regression test before the fix is written.
