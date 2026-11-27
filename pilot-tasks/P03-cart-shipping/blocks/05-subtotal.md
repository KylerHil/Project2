## Subtotal

The subtotal is the value of the goods in the cart at their agreed prices. It is computed as the sum, over all lines, of the line's `unitPriceCents` multiplied by its `quantity`. A cart with one line of three pots at `1250` cents each and one line of a single watering can at `1899` cents has a subtotal of `3 × 1250 + 1899 = 5649` cents.

A line with quantity `0` contributes nothing to the subtotal and is otherwise ignored. It is not an error, and it does not cause the function to treat the cart differently from one in which the line is absent. Similarly, a line with a unit price of `0` contributes nothing whatever its quantity. A cart with no lines has a subtotal of `0`.

The subtotal is reported unchanged in the `subtotalCents` field of the result. It is the figure shown as "Items" in the cart drawer and on the checkout page, and it is the starting point for the other amounts. It never includes shipping, and it never reflects discount codes; the effect of discount codes is reported separately in `discountCents`, so that customers can see both the full value of their goods and the saving their code gave them.

Lines are not merged or deduplicated by this function. In practice the cart service never produces two lines with the same SKU, but if it did, both lines would simply be added to the subtotal like any other lines. The order of lines does not affect any amount.

Unit prices already include any per-product sale price. When a plant is on sale, the cart service stores the sale price as the unit price when the item is added, so this function does not need to know about sales, compare-at prices or price history. Bundles, such as a plant sold together with a matching pot, appear as a single line with their own SKU and bundle price, and are treated exactly like any other line.
