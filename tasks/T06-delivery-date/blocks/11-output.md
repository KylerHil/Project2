## Result

`estimateDelivery` returns the delivery date as a string in the form `"YYYY-MM-DD"`, zero-padded, for example `"2026-04-23"`. Callers compare and sort these strings directly and format them for display themselves, so the function must not return a localized string such as `"Thursday 23 April"`, a timestamp, or a `Date` object.

The returned date is always a business day for the order's holiday list, and it is always strictly later than the order date, because every service level has at least one transit day. These two facts make useful sanity checks in tests, though they follow automatically from computing the estimate step by step and do not need to be enforced separately.

The function returns exactly one date. It does not return a range such as "between Tuesday and Thursday", even though the marketing team has asked for ranges on economy orders. If ranges are ever introduced, they will be computed by a separate function from the same building blocks, so that this function's output stays stable for orders that have already been promised a date.

The result depends only on the fields of the order. Two orders with the same order date, order minute, service level, zone, gift wrap flag and holiday list always receive the same estimate, whatever their ids. The customer service tool relies on this when it recomputes an estimate to explain it to a customer: the recomputed value must match the stored one exactly, or the agent is shown a warning that the estimate has been changed by hand.

The estimate is stored on the order record when the order is created and is never recomputed automatically afterwards, even if the holiday list later changes. Changing a stored estimate is a manual action by customer service, which sends the customer an apology email. This is another reason the function must be deterministic.
