## Purity and side effects

`validateAddress` is a pure function. For the same address and method, it always returns an equal array. It does not read the clock, use random numbers, read environment variables or configuration files, make network calls to carriers or address services, read from the database, or write logs. It keeps no state between calls.

The function must not modify the address object or any of its fields. Trimming, case conversion or any other cleaning must happen on local variables. The address object is frequently shared: the checkout page keeps it in its form state, the order record stores it, and in the marketplace import it is part of a larger order object that is later written to the hold queue. Some callers freeze the object before calling, so an attempt to modify it would throw in strict mode.

All constant data, such as the list of supported countries, the postal code patterns, and the table of which method is available where, can live at module level as `const` values. They never change while the process is running. Avoid module-level regular expressions with the `g` or `y` flag, because their `lastIndex` state is shared between calls and would make the function impure in a subtle way.

The returned array and its error objects are created fresh on every call. Callers append their own errors to the array, for example the payment step adds a billing address error when the card issuer reports a mismatch, so the function must not return a shared constant array, even for the empty result.

Purity keeps the function easy to test and safe to call from anywhere. The rates module calls it once per method to decide which methods to quote, the checkout page calls it when the customer leaves each field, and the import job calls it in a tight loop. None of these callers coordinate with each other, and none of them need to.
