## Data model

An `Order` passed to `estimateDelivery` has these fields:

- `id`: the order number, a string such as `"FB-2026-118204"`. It is not interpreted; it is present so that callers can pass the order record straight through and so that log lines in the callers can refer to it.
- `orderDate`: the order date, as a date string in the form `"YYYY-MM-DD"`.
- `orderMinute`: the order minute, an integer from 0 to 1439 inclusive. For example, 9:30 in the morning is 570, noon is 720, and 23:59 is 1439.
- `serviceLevel`: one of `"express"`, `"standard"` and `"economy"`.
- `zone`: the destination zone, the number 1, 2 or 3.
- `giftWrap`: `true` when the customer added gift wrapping, otherwise `false`.
- `holidays`: the list of holiday dates that apply to the warehouse and its carriers, as date strings in the same form as `orderDate`.

The holiday list is attached to every order by the caller, who reads it from the shop's settings. The list usually covers the current and the next calendar year, so that estimates for orders placed in late December can step into January. It is the same list for every order on a given day, but the function must not assume that and must not remember it between calls.

All fields are always present and always of the declared types. `orderDate` and every holiday are real calendar dates in the stated form, and `orderMinute` is always a whole number in range. The checkout service and the order database enforce this before the function is called, so the function does not need to validate its input or guard against malformed values.

The function returns a single date string in the same `"YYYY-MM-DD"` form. It never returns an empty string, `null` or `undefined`, and it does not return a time of day, because deliveries are promised for a day, not for a time window.
