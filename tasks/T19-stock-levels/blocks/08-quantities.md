## Quantities

Every movement's `quantity` is meant to be a positive whole number of units. Direction is never encoded in the sign: a shipment of five units has quantity `5`, not `-5`, and it is the kind of the movement that decides whether stock goes up or down.

Unfortunately, not every source enforces this. Older handheld scanners occasionally submit a quantity of `0` when the operator confirms a screen without typing a number. The supplier import has produced fractional quantities such as `2.5` when a supplier sent case quantities instead of unit quantities, and a bug in an old version of the returns desk form saved negative quantities. These records are still in the log, and some of them are still posted because nobody noticed them at the time.

The function must ignore any movement whose quantity is not a positive integer. Concretely, a movement counts only if `Number.isInteger(quantity)` is true and `quantity` is greater than zero. Movements with a quantity of zero, a negative quantity, a fractional quantity, `NaN` or an infinite value are skipped entirely: they change no stock level and create no entry in the result. They must not be rounded, truncated, or converted to their absolute value, because any guess about what the operator meant is likely to be wrong and would hide the problem from the people fixing the data.

Skipping a malformed movement is not an error. The function must not throw, log a warning or stop processing; it simply continues with the next movement. A separate data quality report lists malformed movements every morning so that supervisors can void them and enter corrected ones.

Very large quantities are valid as long as they are positive integers. The largest receipts are full containers of a few thousand units, and sums across the whole log stay far below `Number.MAX_SAFE_INTEGER`, so ordinary number arithmetic is exact and no special numeric handling is needed.
