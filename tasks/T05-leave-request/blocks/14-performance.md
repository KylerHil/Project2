## Performance

Validation runs on every keystroke-debounced change in the web portal, once per row in the bulk import, and once per open request in the nightly consistency job. The largest import so far had about 38,000 rows, from a group of practices that joined the chain together with five years of history, and the nightly job re-checks roughly 6,000 open requests across the whole chain.

Each call handles a single request, and the work per call is small: a handful of date comparisons and a scan of the `allowedTypes` list, which never has more than four entries. A straightforward implementation is far fast enough. Do not optimize prematurely with lookup tables of dates, precomputed calendars, or caches, and do not add global state to speed things up.

Date arithmetic should be done with whole day numbers as described for the date format. Building arrays of every day in a request is not necessary for any rule, and a malformed request from an old client could otherwise produce a huge array. For example, the bulk import has seen end dates in the year 2206 caused by a typo, and validation must still return promptly for those rows. Converting a date to a day number is constant work, so rules written in terms of day numbers are not affected by how far apart the dates are.

The function is synchronous. It never awaits anything and must not return a promise, because the import job calls it inside a tight loop and the portal calls it during rendering. If a future rule ever needs data from another service, that data will be added to the policy or to the request by the caller rather than fetched here.

Memory use should be proportional to the number of errors returned, which is at most a few entries. Avoid building large intermediate strings or arrays.
