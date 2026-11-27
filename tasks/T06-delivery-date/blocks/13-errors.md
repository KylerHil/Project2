## Errors and input checking

`estimateDelivery` never throws for inputs that match the declared types and the documented ranges. Its input has already been validated by the checkout service and by the order database, which reject unknown service levels, zones outside 1 to 3, order minutes outside 0 to 1439, and malformed date strings. The function therefore does not repeat those checks and does not need error codes or a result type that can carry an error.

If a caller does pass something outside the documented ranges, the behaviour is undefined, and that is acceptable. In particular, the function should not try to repair or reinterpret bad input, for example by clamping an order minute or by guessing a zone. Silent repairs in an earlier version hid a bug in the address service for weeks, because estimates looked plausible while the zones behind them were wrong.

One situation needs care even with valid input: the search for a business day must terminate. With a realistic holiday list there is always a business day within a few days. A pathological list that marked every weekday of a year as a holiday would make the search long but still finite, as long as the code moves forward one day at a time and the list itself is finite, because the search eventually passes the last listed date. Do not add an arbitrary limit that gives up and returns a wrong date; there is no correct answer to return early.

An empty holiday list is valid and means that only weekends are non-business days. The test environment and the staging shop both run with an empty list, so this case is exercised constantly.

Because there is no error path, callers do not wrap the function in try and catch. An unexpected exception would surface as a failed checkout page, which is far more visible to customers than a slightly wrong date, so code that could throw on valid input, such as indexing past the end of an array, must be avoided.
