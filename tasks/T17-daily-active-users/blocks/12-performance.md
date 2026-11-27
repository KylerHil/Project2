## Performance

The daily job calls `dailyActiveUsers` once with the previous seven days of events, about 2.5 million events, and the full account export, about 180,000 users. A backfill of a full year passes in roughly 120 million events, split by the caller into monthly chunks, so a single call never sees more than about 12 million events. The dashboard backend calls the function with much smaller inputs when someone filters by a custom date range.

At these sizes a single pass over the events, with one map from user id to user built at the start and one set of user ids per date, runs comfortably within the job's time budget of a few minutes. The memory needed for one set of ids per date is small: even on the busiest day of the year there are fewer than 80,000 active accounts.

Implementations must avoid work that grows with the product of the two input sizes, such as scanning the `users` list for every event, or scanning the events once per date. The first version of the rewrite did exactly that in a helper function and took over forty minutes on a year of data before it was caught in review.

Sorting the events is not necessary and should be avoided, because it adds a large constant cost and would require copying the input to keep it unmodified. Grouping by date with a map achieves the same result in one pass.

There is no need for streaming, worker threads, or chunking inside the function. The caller already chunks large backfills, and the function itself should stay simple and synchronous. It must not be `async` and must not return a promise; the declared signature returns the result object directly.

Micro-optimizations such as avoiding closures or hand-rolled hash tables are not wanted. Readable code using built-in `Map` and `Set` is fast enough, and the data platform team values being able to review the counting rules at a glance over saving a few hundred milliseconds.
