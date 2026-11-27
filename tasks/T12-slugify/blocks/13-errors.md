## Error handling

`slugify` never throws for any string input. Every string, including the empty string, strings consisting only of whitespace, strings with unpaired surrogate code units, and strings with control characters such as tabs, line breaks or the null character, produces a valid slug. Characters that cannot be interpreted are simply separators.

This matters because the function runs in places where an exception is very disruptive. In the editor, it runs on every keystroke, and an exception would break the title field while the writer is typing. In the import tool, it runs over thousands of articles from archives of varying quality, and an exception would stop the whole import because of a single malformed title. In both places, a slug that is not perfect is much better than no slug at all, since writers can always edit it by hand before publishing.

The function does not validate its argument at run time. TypeScript guarantees that callers pass a string, and the editor, the publishing service and the import tool all convert missing titles to the empty string before calling. Checks such as `typeof title !== "string"` are therefore unnecessary and should be left out.

The function always returns a non-empty string made only of the characters `a` to `z`, `0` to `9` and the hyphen, that does not start or end with a hyphen and does not contain two consecutive hyphens. Callers rely on this guarantee: the publishing service inserts the slug into the article's address without any escaping, and the analytics pipeline splits slugs into words on hyphens to build its keyword reports. Returning anything outside this format would be a serious bug, and the test suite checks the format for every test case in addition to the exact expected value.

The function never returns `null` or `undefined`. When the title yields no letters or digits, it returns the fallback slug.
