## Invalid parameters

The numeric parameters come from free-text boxes in the schedule editor and from the public API, where they arrive as JSON numbers that may be anything. Before producing any dates, the function checks them and throws a `RangeError` when one is invalid:

- `dayOfMonth` must be an integer from 1 to 31 inclusive. Values such as 0, 32, -5, 1.5 and `NaN` are invalid.
- `intervalMonths` must be an integer of at least 1. Values such as 0, -1, 2.5 and `NaN` are invalid. There is no upper limit; an interval of 24 is unusual but legal.
- `count` must be an integer of at least 0. Values such as -1, 3.5 and `NaN` are invalid. A count of 0 is valid and returns an empty array.

`Number.isInteger` is a convenient check, because it is false for `NaN`, for infinities and for fractions. The `RangeError` message should name the parameter, for example `"dayOfMonth must be an integer from 1 to 31"`, since the public API passes the message back to the developer who made the call. Tests check only the type of the error, not its message.

These checks happen before anything else, so an invalid parameter throws even if the result would otherwise be empty, for instance because the count is 0 or the end date is before the start date.

The date fields are not checked, for the reasons given in the data model: they always come from a date picker or a date column. If a caller passes a malformed date string anyway, the behaviour is undefined.

This is the only situation in which the function throws. For valid parameters, every combination of dates, including an end date before the start date and skip dates that cover every occurrence the function looks at, returns an array, possibly empty, without throwing. The nightly invoicing job processes thousands of schedules in one run and treats an exception as a bug that stops the run, so unexpected throws are expensive.
