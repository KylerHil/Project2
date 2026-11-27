## Invalid dates

Older versions of the mobile app let employees type dates by hand, and those versions are still in use on some practice tablets, so the function must check that each of `startDate`, `endDate` and `submittedOn` is a real calendar date before applying any other rule.

A date string is valid when all of the following hold:

- it matches the pattern of exactly four digits, a hyphen, two digits, a hyphen and two digits, with nothing before or after;
- the month is between 01 and 12;
- the day is between 01 and the number of days in that month of that year, taking leap years into account.

So `"2026-02-28"` and `"2028-02-29"` are valid, while `"2026-02-29"`, `"2026-04-31"`, `"2026-13-01"`, `"2026-00-10"`, `"2026-3-09"`, `"2026-03-09T00:00"` and the empty string are not.

If any of the three dates is invalid, the function returns a list containing exactly one error, with code `"INVALID_DATE"`, and checks nothing else. The other rules all depend on the dates, and reporting them on top of a broken date only confuses the employee. The message should name the field, for example `"endDate is not a valid date"`; if more than one field is invalid, naming the first one in the order `startDate`, `endDate`, `submittedOn` is enough. Tests only look at the code, not at the message.

Note that a wrong date must never cause an exception. Parsing helpers that throw on bad input are fine to use internally only if the exception is caught and turned into the `"INVALID_DATE"` error. Equally, the check must not silently repair a date: JavaScript's `Date` constructor turns 31 April into 1 May, so comparing the parsed parts against the original string is required if `Date` is used for this check.
