## Calendar facts

Hollis uses the Gregorian calendar only. The number of days in each month is fixed except for February:

- 31 days: January, March, May, July, August, October, December;
- 30 days: April, June, September, November;
- 28 days: February in common years, 29 days in leap years.

A year is a leap year when it is divisible by 4, except that years divisible by 100 are leap years only when they are also divisible by 400. So 2024 and 2028 are leap years, 2026 and 2027 are not, 2000 was a leap year, and 2100 will not be one. Getting the century rule right matters even though 2100 is far away, because the horizon for long schedules reaches past it, and the cash-flow forecast for a long schedule with an annual interval can step into that century.

A reliable way to get the number of days in a month in TypeScript is `new Date(Date.UTC(year, month, 0)).getUTCDate()`, where `month` is the ordinary one-based month number: day 0 of the following month is the last day of the month in question. Writing a small helper `daysInMonth(year, month)` with a lookup table and a leap-year function is equally fine, and some reviewers prefer it because it is easier to read.

Be careful with month numbering when `Date` is involved: the month argument of `Date.UTC` and the result of `getUTCMonth` are zero-based, so March is 2, while the date strings and the month numbers used in documentation are one-based. Mixing the two up is the most common bug in date code reviewed by the team, so helper names and parameter names should make clear which convention they use.

Dates before the year 2000 never occur in Hollis, and the function does not need to handle the Julian calendar or historical calendar reforms. Week numbers and weekdays play no part in monthly schedules.
