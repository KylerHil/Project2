## Testing

The function is covered by unit tests written with `node:test` and `node:assert/strict`. Tests construct orders directly, usually starting from a baseline order and overriding a few fields, and compare the returned date string with an expected date. Nothing is mocked, because the function is pure and reads neither the clock nor any service.

Expected dates in tests are worked out by hand with a calendar and written as literal strings, with a comment explaining the steps, for example "processed Wed 15th, ships Wed 15th, standard zone 2 is 3 days: Thu, Fri, Mon 20th". Computing expected values with the code under test, or with a copy of it, is not allowed, because it hides mistakes instead of catching them.

The suite covers each service level and zone in the transit table, the express to zone 3 remapping, orders placed on each kind of non-business day, holidays on processing, ship and transit days, holiday lists that are unsorted, duplicated or contain weekend dates, gift wrapping with and without holidays, month and year boundaries, and leap years. Tests also pass frozen orders and frozen holiday arrays to check that nothing is written.

Most tests use dates in April 2026 because the calendar for that month is easy to keep in mind: Wednesday the 1st, Friday the 3rd, Monday the 6th, Friday the 17th, Monday the 20th, Thursday the 30th. Year-end tests use late December 2026, when Friday the 25th is Christmas Day, and early January 2027.

When a bug is found in production, a test reproducing the exact order that triggered it is added before the fix, with the order number in a comment. Several of the existing tests were added this way, including the one for the module-level holiday cache that survived a year change, and the one for an estimate that landed on a Saturday because of a mistake in stepping forward.
