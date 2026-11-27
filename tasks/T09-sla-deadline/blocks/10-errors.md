## Error handling

`slaDeadline` validates the ticket's opening time, because some tickets reach it through the bulk import tool, which does not check its input as carefully as the intake service. It throws a `RangeError` in these cases:

- `openedMinute` is not an integer, or is less than 0, or is greater than 1439. Values such as `-1`, `1440`, `600.5` and `NaN` are all invalid.
- `openedDate` is not a string in the exact form `"YYYY-MM-DD"`, or names a date that does not exist. Examples of invalid values are `"2026-3-02"`, `"2026/03/02"`, `"2026-13-01"`, `"2026-02-30"` and `"2023-02-29"`. Leading or trailing spaces also make the value invalid.

The error message should name the offending field, for example `"openedMinute out of range: 1440"`, so that the import tool can log something useful. The exact wording is not part of the contract and tests only check the error type.

The function does not validate `priority` or `plan`. The TypeScript types already restrict them, and the intake service and the import tool both reject unknown values before a ticket is stored. Likewise, the entries of `calendar.dates` are not validated, because the admin console only accepts well-formed dates. The `id` and `deskId` fields are never inspected.

Apart from these `RangeError` cases, the function must not throw for any input that matches the declared types. In particular, an empty `dates` list, a ticket opened at minute 0 or minute 1439, and a ticket opened on the last day of a year or on 29 February of a leap year are all valid. The function always returns a deadline; there is no valid input for which no deadline exists.

The function never returns `null` or `undefined`, and it never logs errors itself. Callers catch the `RangeError` and decide what to do: the import tool moves the record to a manual review list, and the dashboard shows "deadline unavailable" for that ticket.
