## Date representation and arithmetic

All dates in this package are strings in the form `"YYYY-MM-DD"`: a four-digit year, a two-digit month and a two-digit day, zero-padded, for example `"2026-03-09"`. They are calendar dates with no time of day and no time zone. Invoices in Hollis are issued for a date, in the business's own calendar, and the function never needs to consider time zones, daylight saving changes or the current time.

Because the format has fixed widths, two dates can be compared with the ordinary string operators `<`, `<=` and `===`, and the result agrees with comparing the dates themselves. Dates produced by the function must use exactly the same zero-padded format, so that callers can compare them with stored dates and look them up in lists by string equality.

Monthly schedules move in whole months, so the most convenient internal representation is a month index: `year * 12 + (month - 1)`. Adding the interval to a month index gives the next candidate month, and converting back gives a year and month with `Math.floor(index / 12)` and `index % 12 + 1`. This avoids building `Date` objects for month arithmetic at all, and it handles year boundaries without special cases: one month after December 2026 is January 2027.

If `Date` is used for anything, use the UTC methods (`Date.UTC`, `getUTCDate` and so on), never the local-time ones, so that the result does not depend on the time zone of the server. Do not parse dates with `new Date("2026-03-09")` followed by local getters, and never call `Date.now()` or `new Date()` without arguments.

To format a date from its parts, pad the month and day to two digits, for example with `String(day).padStart(2, "0")`. Years in Hollis are always four digits, between 2000 and 2199 in practice, so the year needs no padding.
