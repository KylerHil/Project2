## Performance

The checkout page computes three estimates per page view, one per service level, and on a busy spring Saturday the shop serves around 400,000 checkout page views. The order service computes one more estimate when each order is created, and the customer service tool recomputes estimates on demand. A nightly report recomputes the estimate for every order of the previous 90 days to measure how often the promise was met, which is a few hundred thousand calls in a single batch.

Each call does a small amount of work: building a set of holiday strings, which rarely has more than 30 entries, and stepping forward through at most a couple of weeks of dates. A straightforward implementation that steps one day at a time is entirely adequate. Do not precompute calendars for whole years, do not memoize results, and do not introduce global caches; the cost of a bug in such machinery is much higher than the few microseconds it could save.

Converting between date strings and day numbers is the most frequent operation, so it is worth writing it once in a helper and using it everywhere, rather than parsing strings in several places with slightly different code. The helper should be exact for any date in the Gregorian calendar; it is not enough for it to work only for the current year.

Avoid building large arrays, such as an array of every date in a month, to answer questions about single dates. Day-by-day stepping with a holiday lookup at each step keeps memory use constant.

The function runs on the Node.js server and in the nightly batch job, never in the browser, so bundle size is not a concern. Nevertheless the package has no dependencies, and this function should not introduce one; date libraries in particular are not needed for the simple arithmetic involved, and the team removed one in 2025 after it caused a time-zone bug.
