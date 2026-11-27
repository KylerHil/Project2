## Rounding

Applying a rate in basis points to an amount in cents does not, in general, give a whole number of cents. Twenty percent of `1234` cents is `246.8` cents, and five percent of `1250` cents is `62.5` cents. Tax amounts that are not whole numbers of cents must be rounded to whole cents, because only whole cents can be invoiced and paid.

Ledgerline rounds half up. A fraction below one half of a cent is rounded down, and a fraction of one half or more is rounded up. So `246.8` becomes `247`, `246.2` becomes `246`, and `62.5` becomes `63`. Because every amount involved is non-negative, "half up" and "half away from zero" give the same results here, and the implementation does not need to consider negative amounts.

This is not the rounding mode that `Math.round` documents for every case in other languages, and it is not banker's rounding, which would turn `62.5` into `62`. The tax authority's guidance permits either convention, but Northbean's accountants chose half up years ago, every previous invoice was produced that way, and changing the convention now would create differences when invoices are re-issued.

Rounding must be performed on exact values. Computing a tax amount as a floating-point product, such as `1250 * 0.05`, and then rounding it is not acceptable, because the floating-point result can land just below or just above the exact half and round the wrong way. Instead, the implementation should multiply the amount in cents by the rate in basis points, which gives an exact integer number of ten-thousandths of a cent, and then perform the rounding with integer arithmetic, for example by adding `5000` and taking the integer quotient by `10000`.

Each rounded amount is a whole number of cents. The subtotal and the total need no rounding of their own, because they are sums of whole numbers. No rounding happens anywhere other than in the tax calculation.
