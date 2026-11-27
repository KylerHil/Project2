## Data model

A `Cart` has three fields. `lines` is a read-only array of `CartLine` objects, one per product variant. `discountCodes` is a read-only array of `DiscountCode` objects in the order the customer entered them. `shippingMethod` is either `"standard"` or `"express"`. There are no optional fields, and the cart object never carries customer details, addresses or payment information; those live in separate structures that this function does not see.

A `CartLine` has a `sku`, a `unitPriceCents` and a `quantity`. The SKU is a non-empty string used only for identification. The unit price is a non-negative integer number of cents; free items, such as a seed packet given away with a promotion, have a unit price of `0`. The quantity is a non-negative integer. Quantities are normally at least one, but a line with quantity `0` can appear briefly when a customer reduces a quantity with the minus button before the cart drawer removes the line.

A `DiscountCode` has a `code`, a `kind` and an `amount`. The `code` is the text the customer typed, already validated, such as `"SPRING10"`. The `kind` is `"percent"` or `"fixed"`. For a percentage code, `amount` is a whole number of percent between 1 and 100. For a fixed code, `amount` is a positive integer number of cents. The promotions service guarantees these ranges before the code reaches the cart.

A `CartTotal` has four fields, all integers in cents: `subtotalCents`, `discountCents`, `shippingCents` and `totalCents`. Each is described in its own section. They are always non-negative, and the discount is reported as a positive number that is subtracted, not as a negative number.

The cart may have no lines at all. That happens when a customer opens the cart drawer before adding anything, or after removing everything. It may also have no discount codes, which is the most common case. Both arrays may be empty at the same time.
