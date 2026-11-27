## Error handling

The function either returns a complete result or throws. It never returns a partial result, `null` or `undefined`, and it never returns a result that contains `NaN`.

There are exactly three situations that cause an error, and they have been described with the rules they belong to. A line with an invalid quantity or unit price causes a `RangeError` whose message contains the line's SKU. A line whose tax code is missing from `taxRates` causes an `Error` whose message contains the tax code. A line whose tax code maps to a rate that is not an integer from `0` to `10000` causes a `RangeError` whose message contains the tax code. Nothing else is an error.

Tests check errors with `assert.throws`, passing the expected error class where it is a `RangeError` and a regular expression that matches the required SKU or tax code in the message. The rest of the wording is free. Messages such as `invalid quantity on line BEAN-ESP-1KG` or `unknown tax code "STD2"` are good models. Because `RangeError` is a subclass of `Error`, a test that expects only `Error` also accepts a `RangeError`, but tests for invalid lines and invalid rates do check the more specific class.

Messages must not contain prices, quantities or customer details. Errors from this function are shown to account managers in the order screen and are also logged, and the logs are retained longer than invoice drafts. The SKU and the tax code are not sensitive and identify the problem precisely enough.

Errors are thrown synchronously. The function does not return a promise and does not accept a callback.

When the function throws, the caller does not save or send the invoice. In the order screen the message is shown next to the totals area, and the account manager can correct the line or the tax setting and try again. In the accounting export, an error stops the export and alerts the finance team.
