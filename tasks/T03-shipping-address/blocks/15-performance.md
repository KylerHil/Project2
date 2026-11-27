## Performance

The checkout page calls `validateAddress` when the customer leaves an address field, and again when they choose a shipping method. The rates module calls it once for each of the three methods whenever the address changes, to decide which prices to show. The marketplace import calls it once per imported order, and on busy days that means about thirty thousand calls within a few minutes after each marketplace sends its batch.

Each call works on eight short strings and a handful of fixed patterns. A straightforward implementation that checks each field in turn, with one trim, one length count and at most one regular expression per field, runs in a few microseconds. There is no need to optimize beyond that. Readability matters much more than speed for this function, because the rules change a few times a year and are reviewed by people outside the engineering team.

Do not cache results between calls. Addresses change constantly while the customer is typing, and a cache keyed on the address would mostly miss. It would also keep customer addresses and phone numbers in memory longer than necessary, which the privacy review for the checkout service specifically asked to avoid.

Values that are far longer than any limit can still reach the function, especially through the marketplace feed, which has once sent a ten-kilobyte `line2` containing a whole product description. The function must still handle such values correctly and quickly. Linear work in the length of each field is fine; anything that grows faster than that is not.

The performance budget for one call is half a millisecond at the 99th percentile in production. The current implementation uses a small fraction of that budget, and the time is dominated by the request handling around it. If the budget is ever exceeded, the first suspect should be a regular expression that backtracks on long input.
