## Result shape

The function returns a plain object whose keys are activity dates and whose values are the DAU counts for those dates. For example, a result might be `{ "2026-03-14": 412, "2026-03-15": 398 }`. The object must be a fresh object created by the function, with no prototype tricks; callers serialize it with `JSON.stringify` and also iterate over it with `Object.entries`.

A date appears in the result only if at least one account was counted as active on it. Dates with no counted activity are omitted rather than reported with a value of zero. This keeps the result small for backfills over long ranges with sparse data, and the dashboard already knows how to show a missing date as zero. A date can be absent even if it appears in the events, for instance when every event on that date was passive or came from an unknown account. When nothing at all is counted, including when both input lists are empty, the result is an empty object `{}`.

Every value in the result is therefore a positive integer. The function never returns negative numbers, fractions, `NaN`, or strings as values.

Key order in the returned object is not part of the contract. Tests compare results with deep equality, which ignores key order, and callers that need dates in order sort them themselves. Implementations are free to insert dates in whatever order is most natural, typically the order in which they are first seen.

The function does not return any other information: no list of user ids, no breakdown by event type, no count of skipped events. A previous draft returned the set of active user ids per date so that callers could compute other metrics, but it was removed because it put account ids into dashboard caches that were never meant to hold personal data. Callers that need such details use separate, more tightly controlled functions.
