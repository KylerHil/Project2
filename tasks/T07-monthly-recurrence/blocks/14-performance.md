## Performance

Hollis has about 9,000 businesses with a total of roughly 210,000 active monthly schedules. The nightly invoicing job expands every active schedule once or twice, asking for up to 24 occurrences each. The cash-flow forecast expands each of a business's schedules with a count of 60 whenever the business owner opens the forecast page. The schedule editor expands one schedule with a count of 12 on every change to the form, debounced to a few calls per second.

Each call therefore examines at most a few dozen candidate months in normal use, and at most 1,200 in the worst case. A straightforward loop over candidate months, doing a constant amount of work for each, is entirely adequate. Do not precompute calendars, do not memoize, and do not introduce module-level caches.

The work per candidate month should be constant: compute the year and month from the month index, work out the occurrence date in that month, compare it with the start date and the end date, and look it up in a set of skip dates. Looking up skip dates by scanning the array for every month is acceptable for the usual short lists, but building a `Set` once per call is cleaner and protects against the occasional schedule with hundreds of skip dates imported from another system.

Avoid generating every calendar day between the start and the end, or every month for a hundred years up front, and then filtering. Such approaches are slower and harder to read, and they have caused memory spikes in the forecast job in the past.

The function is synchronous and returns a plain array, never a promise. The nightly job calls it in a tight loop, and the schedule editor calls it during rendering.

The package has no dependencies. Do not add a date library to implement this function; the month index arithmetic needs only integer operations and, at most, the built-in `Date.UTC`.
