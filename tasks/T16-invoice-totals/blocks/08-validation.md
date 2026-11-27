## Validating lines

Before any amount is calculated, every line is checked. A line is invalid if its `quantity` is not an integer or is less than `1`, or if its `unitPriceCents` is not an integer or is less than `0`. Values such as `0.5`, `-1`, `NaN` and `Infinity` are all invalid for both fields; a quantity of `0` is invalid, while a unit price of `0` is valid.

When a line is invalid, the function throws a `RangeError`. The message must contain the SKU of the invalid line, so that the account manager can find it on the draft invoice. If several lines are invalid, the function reports the first one in the order of `lines`; it does not need to collect all problems.

Fractional quantities are invalid even though some products, such as coffee sold by weight, could in principle be sold in fractional units. Ledgerline models those products with a fixed pack size, so a customer orders a whole number of one-kilogram bags, and a fractional quantity always means that something went wrong when the order was imported from the trade portal.

Negative quantities and negative prices are invalid because credit notes, which reverse an invoice, are produced by a different function with its own rules. An invoice line can never reduce the amount payable.

The SKU itself is not validated beyond being used in messages. An empty SKU does not cause an error by itself, although Ledgerline's order screens make it impossible to create one.

The order of checks matters only for which error is reported. The function checks each line completely, its quantity, its unit price and then its tax code and rate, before moving on to the next line. An invalid line therefore causes an error even if a later line also has an unknown tax code, and the error reported is the one for the earlier line.

If no line is invalid and every tax code is known and has a valid rate, the function always returns a result.
