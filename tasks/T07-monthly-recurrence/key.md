## Months without the chosen day

Some months do not contain the chosen `dayOfMonth`: April has no 31st, and February has no 30th or 31st and, outside leap years, no 29th. Such a month is not skipped. Its occurrence is placed on the last day of that month instead, for example 2026-04-30 for a `dayOfMonth` of 31, or 2026-02-28 (2028-02-29 in a leap year) for a `dayOfMonth` of 29, 30 or 31. In every month that does contain the chosen day, the occurrence falls on that day as usual.
