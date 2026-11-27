## Data model

The function takes two arguments and returns one object, all described by the types in the signature.

The first argument, `lines`, is a read-only array of `InvoiceLine` objects. Each line has four fields. `sku` is a non-empty string that identifies the product; it is used only for error messages. `quantity` is the number of units, a positive whole number. `unitPriceCents` is the price of one unit in whole cents, before tax. `taxCode` is the tax code that applies to the line. The order of the lines is the order in which they appear on the invoice document, which is the order in which the account manager or the portal added them.

The second argument, `taxRates`, is a read-only record that maps tax codes to rates in basis points. It is loaded by the caller from Ledgerline's tax settings for the invoice date, because rates change from time to time and an invoice must always use the rates in force on its own date. The record usually contains more codes than any single invoice uses; codes that no line uses are simply ignored.

The result is an `InvoiceTotals` object with four fields. `subtotalCents` is the subtotal. `taxCents` is the tax. `totalCents` is the total. `taxByCode` is the tax breakdown, a record that maps each tax code used on the invoice to the part of the tax that belongs to it.

All numeric fields in the input and the output are JavaScript numbers that hold integers. The function never produces fractional values, `NaN` or negative values. Amounts on a single invoice stay far below the range in which JavaScript numbers lose integer precision, even when multiplied by a rate in basis points, so plain `number` arithmetic on integers is exact for every calculation the function needs to make, as long as amounts are multiplied by rates before any division takes place.

The result is a new object, created by the function, and its `taxByCode` record is a new object as well.
