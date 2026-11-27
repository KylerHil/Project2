## Testing

The module is covered by unit tests written with `node:test` and `node:assert/strict`. Tests build rules directly, usually from a baseline rule with a few fields overridden, call `expandMonthly`, and compare the returned array with an expected array of date strings written out by hand. Nothing is mocked, because the function is pure and reads neither the clock nor any service.

Expected dates are always written as literals worked out with a calendar, never computed by a copy of the implementation. Where the reasoning is not obvious, a short comment explains it, for example "March starts after the 15th, so the first occurrence is in June".

The suite covers:

- simple monthly schedules, and intervals of 2, 3, 12 and more, including year boundaries;
- start dates before, on and after the chosen day in the first candidate month;
- end dates that cut the schedule short, end dates exactly on an occurrence, and end dates before the start date;
- skip dates that match occurrences, skip dates that match nothing, and unsorted or duplicated lists;
- counts of zero and counts larger than the schedule can provide;
- the horizon, using a count larger than 1,200;
- every kind of invalid parameter, checking that a `RangeError` is thrown;
- leap years and the century rule;
- frozen inputs, to check that nothing is written.

When a bug is reported by a business, a test reproducing the exact rule from the report is added before the fix, with the support ticket number in a comment. Several of the current tests came from such reports, including a quarterly schedule whose first occurrence was placed in the wrong month and a schedule whose skip date removed the wrong invoice after a time zone conversion.

Tests must not depend on the current date, the time zone of the machine, or the order in which they run.
