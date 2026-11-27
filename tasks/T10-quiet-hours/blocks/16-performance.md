## Performance

`scheduleReminder` does a handful of integer operations per call and has no loops over large data, so performance is not a concern for any single call. The function is, however, called very often. The nightly expansion of recurring events produces a few hundred thousand calls in one batch, a user who changes a lead time triggers a recalculation of all their future events, and the phone apps call it on every keystroke in the event editor to update the preview.

The implementation should therefore avoid needless allocation. It should not build intermediate arrays or objects, should not create `Date` objects, and should not convert numbers to strings and back. A straightforward sequence of integer calculations with a few `if` statements is both the fastest and the clearest implementation.

Do not add caching. Results must not be memoised by event id or by argument values, both because the function must be pure and because the inputs change frequently enough that a cache would rarely help. The cost of recomputing is negligible compared with loading the event from the database.

Integer arithmetic must stay within safe integer range. Local minutes for any realistic date are well below one billion, and lead times are at most two weeks, so no intermediate value comes anywhere near `Number.MAX_SAFE_INTEGER`. There is no need for `BigInt`.

Some developers have proposed precomputing reminder times for all occurrences of a series at once, using the recurrence rule directly. That would be faster for the nightly batch, but it would require the function to understand recurrence rules, which are deliberately kept out of this module. The current design accepts the cost of calling the function once per occurrence in exchange for a much simpler contract, and the nightly batch finishes in well under a minute with the current implementation.
