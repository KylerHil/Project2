## Total and result

The total is the amount the customer pays. It is computed as the subtotal, minus the discount after the limit has been applied, plus the shipping charge. Because the discount never exceeds the subtotal, the total is never negative, and it is at least the shipping charge. For a cart with a subtotal of `3000` cents, a fixed code worth `500` cents and express shipping, the total is `3000 − 500 + 1499 = 3999` cents.

The function returns a new `CartTotal` object with exactly four fields: `subtotalCents`, `discountCents`, `shippingCents` and `totalCents`. Each field is an integer. The four fields always satisfy the equation `totalCents = subtotalCents − discountCents + shippingCents`, and callers rely on that relationship: the checkout page shows the first three as separate rows and the fourth as the bold total line, and the finance team's reconciliation checks the equation for every order.

The result must not contain any additional fields, such as a breakdown per code or a currency, because it is serialised directly into the order record and the payment request, whose schemas are strict and reject unknown properties. A per-code breakdown, if it is ever needed, will be a separate function.

The total is the amount sent to the payment provider. The provider charges exactly this number of cents, and the order confirmation email repeats it. If the total is `0`, which can happen when an empty cart is shown in the cart drawer, the checkout does not create a payment at all; that decision is made by the checkout, not by this function, which simply reports `0`.

The result object is a plain data object. It must not be frozen, must not have getters, and must not share structure with the input cart. Each call returns a fresh object, even for identical carts, because some callers attach the result to other structures and later modify their own copy, for example when customer service applies a goodwill adjustment in the back office.
