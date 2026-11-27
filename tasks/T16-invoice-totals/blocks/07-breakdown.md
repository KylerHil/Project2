## Tax breakdown and totals

The result's `taxByCode` field contains one entry for each tax code that is used by at least one line of the invoice, and no other entries. Codes that appear in `taxRates` but not on any line are absent. The value of each entry is the tax, in whole cents, that belongs to the lines with that tax code. A code whose rate is zero, or whose lines all have a net amount of zero, has an entry with the value `0`.

The keys of `taxByCode` are inserted in the order in which their tax codes first appear in `lines`. The invoice document prints the breakdown in that order, so the code of the first line always comes first. Tests check this order by comparing `Object.keys` of the breakdown with an expected array.

The result's `taxCents` field is the tax of the invoice, and it must be exactly equal to the sum of the values in `taxByCode`. The invoice document prints both the breakdown and the tax, and the tax authority requires that they agree. An implementation must therefore not compute `taxCents` by a route that could give a different figure from the sum of the breakdown.

The result's `totalCents` field is `subtotalCents` plus `taxCents`. No other amount is added to the total: there are no shipping charges, deposits or fees in this calculation, as described with the items that are out of scope.

To summarise the relationships that every result must satisfy, and which the test suite checks on every result: `subtotalCents` is the sum of the net amounts of the lines; `taxCents` is the sum of the values in `taxByCode`; `totalCents` is `subtotalCents + taxCents`; every value is a non-negative integer; and the keys of `taxByCode` are exactly the distinct tax codes of the lines, in order of first appearance.

For an invoice whose lines all use the same tax code, `taxByCode` has a single entry equal to `taxCents`.
