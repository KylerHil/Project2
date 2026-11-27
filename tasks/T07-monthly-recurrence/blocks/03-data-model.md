## Data model

A `MonthlyRule` has these fields:

- `startDate`: the start date, as a date string in the form `"YYYY-MM-DD"`.
- `dayOfMonth`: the chosen day of month, a number that should be a whole number from 1 to 31.
- `intervalMonths`: the interval, a number that should be a whole number of at least 1.
- `endDate`: the end date as a date string in the same form, or `null` when the schedule has no end.
- `skipDates`: the list of skip dates, as date strings in the same form. The list may be empty.

The second argument, `count`, is the number of occurrences wanted, which should be a whole number of zero or more.

`startDate`, `endDate` and every entry of `skipDates` are always real calendar dates in the stated form. The schedule editor uses a date picker for them, and the database stores them in a date column, so the function does not need to check their format. The numeric fields, on the other hand, are typed into free-text boxes in the editor and in the public API, and their values must be checked, as described in the rules for invalid parameters.

The `startDate` does not have to fall on the chosen day of month. It is common for a business owner to create a schedule on, say, the 9th, with invoices on the 1st of each month; the start date is then the 9th and the first invoice is on the 1st of the following month.

The function returns an array of date strings in the same `"YYYY-MM-DD"` form. The array is always a new array created by the call, and it may be empty.

Rules are stored in the database as JSON, with exactly these fields. Older rules saved before the `skipDates` field existed are migrated on read to have an empty list, so the function always receives all five fields.
