## Empty invoices and boundary cases

An invoice with no lines is valid. Ledgerline creates an empty draft invoice as soon as an account manager starts a new order, and the order screen shows its totals while the draft is being filled. For an empty `lines` array the function returns a result in which `subtotalCents`, `taxCents` and `totalCents` are all `0` and `taxByCode` is an empty object. The `taxRates` record is not consulted at all in that case, so it may be empty too.

An invoice whose lines all have a unit price of zero, such as a shipment of samples only, is also valid. Its subtotal, tax and total are zero, and its tax breakdown has an entry with the value `0` for each tax code used, as for any other invoice.

An invoice whose lines all use zero-rated tax codes has a tax of `0` and a total equal to its subtotal. The breakdown still lists each zero-rated code.

Very large invoices exist. The largest customers order equipment for several new cafés at once, and the largest single invoice on record had seventy-three lines and a total of a little under four hundred thousand euros. Those values are far from any numeric limit, so the function does not need to guard against overflow. It also does not need to guard against an extremely long `lines` array, since Ledgerline's order screen limits an invoice to five hundred lines.

The function does not treat any quantity or price as suspicious because of its size. A quantity of `5000`, which is a normal order of paper cups, or a unit price of `1250000`, which is the price of a large espresso machine, are valid like any other values.

Lines whose net amount is zero still go through validation and tax code lookup. An unknown tax code on a free sample line is an error, exactly as it would be on any other line, because the same code would also be wrong on the invoice document.
