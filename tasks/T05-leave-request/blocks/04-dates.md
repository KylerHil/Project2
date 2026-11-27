## Date representation

Every date in this module is a string in the form `"YYYY-MM-DD"`: a four-digit year, a two-digit month and a two-digit day, separated by hyphens, for example `"2026-03-09"`. Dates have no time of day and no time zone. They are calendar dates in the practice's local calendar, and the server has already converted any timestamps into this form before calling the function. `validateLeaveRequest` therefore never needs to think about time zones, daylight saving changes, or the current time on the machine it runs on.

Because the format has fixed widths and leading zeros, two valid date strings can be compared with the ordinary string operators `<`, `<=`, `===` and so on, and the comparison gives the same answer as comparing the dates. Comparisons of this kind are encouraged because they are simple and fast.

When a rule needs to do arithmetic with dates, such as stepping from one day to the next or comparing how far apart two dates are, convert each date to a whole day number first. A convenient way to do this in TypeScript is `Date.UTC(year, month - 1, day) / 86_400_000`, which gives an integer for every valid date because UTC has no daylight saving changes. Do not construct dates with `new Date("2026-03-09")` followed by local-time getters, and do not use `Date.now()`; both make the result depend on the server's clock or time zone, which has caused bugs in the past.

Only the Gregorian calendar is used. Years are always four digits and in practice fall between 2000 and 2099, but the function should not rely on that range. Leap years follow the usual rule: a year divisible by 4 is a leap year, except years divisible by 100, which are leap years only when also divisible by 400. So 2028 is a leap year with a 29 February, and 2100 is not.

The rota planner and payroll use the same representation, so dates can be passed between modules without conversion.
