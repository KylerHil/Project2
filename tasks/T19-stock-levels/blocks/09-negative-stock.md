## Negative stock

Stock levels are allowed to be negative, and the function must report negative values exactly as they come out of the arithmetic. It must not clamp them to zero, drop them from the result, or treat them as errors.

Negative stock happens in real operations for ordinary reasons. The most common one is timing: a picker ships units that physically arrived on the dock in the morning, but the receiving clerk does not post the receipt until the afternoon. If `stockLevels` is called in between, the shipment has been counted and the receipt has not. Another cause is a receipt posted against the wrong warehouse, which shows up as surplus in one building and a shortfall in the other until a supervisor voids and re-enters it. Occasionally a transfer is recorded as leaving a warehouse before the matching receipt into that warehouse has been posted.

Operations staff rely on seeing these negative numbers. The replenishment dashboard highlights negative entries in red, and the nightly reconciliation job puts every negative entry at the top of its exception list so that the warehouse team can investigate it the next morning. If the function hid negative stock, those mistakes would silently turn into wrong reorder quantities.

For example, if `"BOI-1"` has a posted shipment of three units of `"TG-STOVE-1"` and no other counted movement for that SKU, the result contains `{ "BOI-1": { "TG-STOVE-1": -3 } }`. If a posted receipt of three units later arrives, the stock level becomes zero and, like any other zero entry, it is left out of the result.

The web store treats any stock level of zero or below as "out of stock", so negative values never reach customers as strange numbers. That logic lives in the web store endpoint, not in `stockLevels`, which always returns the raw totals.
