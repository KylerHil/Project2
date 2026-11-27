## Testing

The stock module has a dedicated unit test suite that runs on every pull request. The tests use Node.js's built-in test runner and strict assertions, and they import only the exported types and the `stockLevels` function. Each test builds a small list of movements by hand with a helper that fills in default values for the fields it does not care about, calls the function, and compares the whole result with an expected object using deep strict equality.

Because comparisons are on the whole object, tests detect extra keys as well as wrong values. An unexpected zero entry, an empty warehouse object, or a SKU key that was not normalised all cause a failure, even if every expected value is present and correct.

The suite covers each kind of movement on its own and in combination: receipts, shipments, transfers between two warehouses and returns. It also covers the skipping rules (voided movements and invalid quantities), SKU normalisation, exact warehouse codes, negative stock, removal of zero entries and empty warehouses, transfers whose source and destination are the same, independence from input order, and the empty input. A purity test passes deeply frozen movements and a frozen array and checks that the function does not throw and returns the expected result.

Tests never mock anything. The function is pure and synchronous, so there is nothing to mock and no need for timers or asynchronous helpers. Tests must not depend on the order of keys in the result.

When a production incident reveals a case the suite did not cover, the fix is accompanied by a regression test that reproduces the incident's movements in a reduced form. Several of the rules in this specification started that way, which is why some tests have names that refer to the incident ticket.

Integration tests for the callers, such as the reconciliation job and the web store endpoint, live in their own repositories and are not part of this suite.
