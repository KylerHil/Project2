## Performance

The function runs on every keystroke in the signup form, after a short debounce, and once per imported name in the migration script. In production the taken list holds roughly 180,000 usernames and grows by a few hundred per day during the spring planting season, when signups peak.

A single linear pass over the taken list per call is fast enough. A naive implementation that walks the list once takes well under a millisecond on the API servers for the current size. Building a `Set` from the list inside each call is also fine, but it is not required and does not help much for a single lookup. Do not add a module-level cache of the taken list or of earlier results: the list changes between calls as members sign up, and a stale cache would let two members register colliding names.

Because the taken check runs last, most calls never touch the list. Members typically type several characters before the name is long enough and well formed, and each of those intermediate calls returns early with a shape code. Implementations should keep this property by not preprocessing the whole list before the cheaper checks have passed.

Keep the scan simple and readable. There is no need for clever data structures, early sorting, or binary search; a plain loop or a call to `some` over the list is what reviewers expect to see, and it is comfortably within budget.

The migration script for a large partner society processes about 12,000 names in one run, each against the full taken list. At the current list size this takes a few seconds in total, which is acceptable for a job that runs once per society. If the list ever grows by an order of magnitude, the plan is to move the taken check into a database index on the API side, not to add caching inside this function. The performance budget for a single call in the signup path is five milliseconds at the 99th percentile.
