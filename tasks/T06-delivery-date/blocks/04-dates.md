## Dates and times

Dates in this package are strings in the form `"YYYY-MM-DD"`, with a four-digit year and two-digit month and day, for example `"2026-04-17"`. They are calendar dates in the warehouse's local calendar. The time of day of an order is carried separately in `orderMinute`, as minutes after local midnight at the warehouse. The checkout service has already converted the customer's clock into warehouse local time, so the function never deals with time zones, daylight saving changes or UTC offsets, and must not try to.

To do arithmetic with dates, convert a date string into a whole day number, step forwards by whole days, and convert back. A reliable way to do this in TypeScript is to split the string into year, month and day, call `Date.UTC(year, month - 1, day)` and divide by 86,400,000; to convert back, multiply by 86,400,000, build a `Date` and read it with the `getUTC...` methods, padding month and day to two digits. Using UTC methods throughout avoids the daylight saving problems that come with local-time methods. Do not parse dates with `new Date("2026-04-17")` and local getters, and never read the current date or time.

The day of the week of a date can be found with `getUTCDay()` on the same UTC-based `Date`, where 0 is Sunday and 6 is Saturday. As a fixed reference point, 2026-01-05 is a Monday, and 2026-01-01 is a Thursday.

Because the format has fixed widths and leading zeros, valid date strings can be compared with `===`, `<` and `>` directly, and holidays can be looked up by exact string equality. Dates produced by the function must use the same zero-padded format so that callers can compare them in the same way.

Month and year boundaries need no special handling when day numbers are used: stepping one day forward from `"2026-12-31"` gives `"2027-01-01"`, and from `"2028-02-28"` gives `"2028-02-29"`, because 2028 is a leap year.
