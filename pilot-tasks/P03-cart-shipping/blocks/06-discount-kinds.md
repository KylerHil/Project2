## Discount code amounts

Each discount code in the cart contributes an amount in cents to the discount, depending on its kind.

A **fixed** code contributes exactly its `amount`. A code worth five dollars has an `amount` of `500` and contributes `500` cents, whatever the contents of the cart. Fixed codes are typically handed out by customer service as an apology for a late delivery, or printed on leaflets included in parcels.

A **percent** code contributes the given percentage of the subtotal. Its `amount` is a whole number of percent, so a code with `amount: 15` contributes fifteen percent of the subtotal. Because the subtotal is in cents and the percentage may not divide it evenly, the result is rounded to the nearest whole cent, with exact halves rounded up. For a subtotal of `2999` cents and a ten percent code, the exact value is `299.9` cents, which rounds to `300`. For a subtotal of `1005` cents and a ten percent code, the exact value is `100.5` cents, which rounds up to `101`. Rounding is applied separately to each percent code, before the contributions are added together.

Percent codes are always calculated from the subtotal as defined in this specification: the sum of the line amounts. They are never calculated from the subtotal reduced by other codes, and never from an amount that includes shipping. A percentage of `100` therefore contributes the whole subtotal.

Codes do not apply to individual products or categories. Some competitors offer codes that only discount, say, seeds, but the commercial team decided against that complexity. Every code applies to the cart as a whole, and the cart service has already rejected codes that are expired, used up, or restricted to other customers before the cart reaches this function.

The `code` text itself does not affect the amount. Two codes with different text but the same kind and amount contribute the same, and the function must never parse the text, for example to extract a number from `"SAVE20"`; the `kind` and `amount` fields are authoritative.
