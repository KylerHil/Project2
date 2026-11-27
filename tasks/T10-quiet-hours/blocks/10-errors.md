## Error handling

`scheduleReminder` validates the lead time that applies to the event, because preferences are edited by users and older app versions saved values that the current settings screen would reject. The applicable lead time is the one chosen by the lead time rules: the value in `leadByKind` for the event's kind if present, and `defaultLeadMinutes` otherwise. The function throws a `RangeError` if that value:

- is not an integer, for example `7.5` or `NaN`;
- is negative, for example `-15`;
- is greater than 20160, which is two weeks in minutes.

The check is made for every event, including all-day events, even though all-day events do not use the lead time in their calculation. This keeps error reporting consistent: an invalid setting for birthdays is reported the first time any birthday is scheduled, whether it is timed or all-day.

Only the applicable lead time is checked. If `leadByKind` contains an invalid value for a different kind, or if `defaultLeadMinutes` is invalid but is overridden for the event's kind, the function does not throw, because those values do not affect this event. The settings screen cleans up invalid values the next time the user opens it.

The error message should mention the kind and the offending value, for example `"invalid lead time for deadline: -15"`, so that support staff can recognise the problem in logs. The exact wording is not part of the contract, and tests only check that a `RangeError` is thrown.

The function does not validate the event. The event service guarantees that `startsAt` and `createdAt` are non-negative integers, that all-day events start at a multiple of 1440, and that `kind` is one of the three declared values. Apart from the `RangeError` cases above, the function must not throw for any input that matches the declared types, and it always returns a non-negative integer.
