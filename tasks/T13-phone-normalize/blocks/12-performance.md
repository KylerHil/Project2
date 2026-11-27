## Performance expectations

The function is called once for each order during ingestion, which is a few hundred thousand calls on a busy day, and once for every stored customer during the nightly deduplication job, which is several million calls in one batch. Neither of those volumes is a problem for a straightforward implementation, but the function must not do anything that scales badly.

The expected cost is linear in the length of the input string, with a small constant factor. A single pass over the characters to remove separators and check for invalid characters, followed by a few string comparisons against the country table, is entirely adequate. There is no need for precomputed lookup structures beyond the country table itself, and no need to optimise the rare failure cases.

Regular expressions are allowed, but they must be simple. A character-class test such as checking that a string contains only digits is fine. Patterns with nested quantifiers or alternations that can backtrack exponentially are not, because the input comes directly from public checkout forms. A review rule in this repository flags any regular expression with nested quantifiers, and the pull request will not be merged until it is removed.

The function must not allocate large intermediate structures. Building an array of characters for the cleaned string is acceptable; building one per country candidate is not necessary and should be avoided.

We benchmarked the previous implementation, which wrapped a large third-party phone-number library, at around forty microseconds per call, dominated by metadata loading. The target for this module is well under five microseconds per call on the deduplication workers. That target is generous for the work involved and should be met by any implementation that follows the rules described here without unnecessary detours.

Memory use is dominated by the country table, which is tiny. The module must not keep caches of previous results; callers that want caching implement it themselves, keyed on both arguments.
