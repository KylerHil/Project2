## Performance

The function is called often but on small inputs. A busy index page formats about sixty headlines per request, the newsletter builder formats a few hundred per send, and the archive re-indexing job formats all 120,000 archived headlines in one run, roughly once a month. A typical headline is under a hundred characters. Any implementation that does a constant amount of work per character, such as splitting on whitespace, mapping over the words and joining them again, is fast enough for all of these uses by a wide margin.

Measurements on the production servers show that a straightforward implementation formats the whole archive in well under a second, which is negligible compared with the database reads the re-indexing job performs. There is therefore no need for micro-optimisation or caching of previous results. Caching in particular is forbidden by the purity rules, and it would also grow without bound in the long-running re-indexing process.

Regular expressions are welcome where they make the code clearer, but implementations should avoid patterns with catastrophic backtracking. The archive contains a handful of very long pasted headlines, and a pattern with nested quantifiers once froze the re-indexing job for several hours on a single headline consisting of thousands of spaces and hyphens. Simple patterns such as splitting on `\s+` and testing single characters are safe.

Constant data, such as a compiled regular expression, may be defined at module level, since it is created once and never changes. That is not considered state for the purposes of the purity rules. Mutable module-level variables, on the other hand, are not allowed.

The function runs synchronously. It must not return a promise, schedule work, or yield to the event loop, because some callers use it inside template rendering code that cannot await anything.
