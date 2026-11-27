## Performance expectations

The function is fast by any measure. Even the largest invoices have fewer than a hundred lines, and the work per line is a few multiplications, a lookup and an addition. The order screen calls the function on every change to a draft invoice, which can mean several times per second while an account manager types quantities, and the response must feel instant. The accounting export calls it once per invoice for a whole month, which is a few thousand calls.

The implementation should make a single pass over the lines, or at most two passes where that makes the code clearer, for example one pass for validation and one for calculation. It must not do anything whose cost grows faster than the number of lines, such as searching the whole list of lines again for every line.

Looking up a tax code in `taxRates` is a property access on a small record and is cheap. There is no need to convert the record to a `Map` first. The implementation should, however, make sure that it only finds own properties of the record, so that a tax code such as `toString` or `constructor` is reported as unknown rather than matching a property inherited from `Object.prototype`. Using `Object.hasOwn` or `Object.prototype.hasOwnProperty.call` for the presence check is the expected approach.

The function must not use any arbitrary-precision decimal library, nor convert amounts to strings and back. Integer arithmetic on JavaScript numbers is exact for the magnitudes involved, as explained with the data model, and is both faster and simpler.

Allocation should be modest: one result object, one breakdown record, and a few local variables. Building intermediate arrays of per-line figures is acceptable for clarity, since the arrays are small, but it is not necessary, and reviewers will ask for a simpler loop if the intermediate structures make the code harder to follow.
