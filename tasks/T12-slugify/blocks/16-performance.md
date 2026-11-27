## Performance

`slugify` is cheap, but it is called often and in places where latency is visible. The editor calls it on every keystroke in the title field, in the writer's browser, so it must never cause noticeable typing lag, even on older phones. The import tool calls it once per imported article, and the largest archives imported so far contained a little over two hundred thousand articles. The publishing service calls it once per published article, which is a few thousand times per hour at peak.

An implementation that makes a small, fixed number of passes over the title is more than fast enough for all of these uses. The natural implementation, which normalises the string, applies a handful of regular expression replacements, and does some final checks, has linear cost in the size of the title and is the expected solution. There is no need to hand-write a character-by-character state machine for speed, and doing so would make the rules harder to review.

Regular expressions should be defined once, at module level, rather than created on every call. Precompiled patterns are noticeably faster in the editor on older devices, and they also make the rules easier to read at a glance, because each pattern can be given a descriptive constant name such as `COMBINING_MARKS` or `SEPARATOR_RUNS`. When a module-level regular expression uses the global flag, it should only be used with methods such as `replace` that reset its position, never with `test` or `exec` across calls, because those keep state in the `lastIndex` property.

Do not add memoisation. As described in the purity rules, caching results between calls is not allowed, and the cost of recomputing a slug is far below anything a cache could save. The editor already debounces its server requests, but it calls the function locally without debouncing, and that has never been a performance problem.

The function allocates only a few intermediate strings per call, which is negligible for the garbage collector in every environment where it runs.
