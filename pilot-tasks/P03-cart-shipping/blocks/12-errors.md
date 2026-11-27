## Error handling

`cartTotal` never throws for a cart that matches the declared types and the value ranges described in the data model. Carts with no lines, carts with no codes, lines with quantity `0`, free items and codes worth more than the goods are all ordinary situations with well-defined results, not errors. The function always returns a complete `CartTotal`.

Validation happens before the function is called. The cart service rejects negative prices and quantities, non-integer amounts and unknown shipping methods when items are added or the method is selected. The promotions service rejects malformed codes, percentages outside 1 to 100 and non-positive fixed amounts before a code is attached to the cart. Because of these guarantees, the function may assume that every number it receives is a non-negative safe integer within the documented range, and it should not add defensive checks for `NaN`, negative values, fractions or unknown strings. Such checks would never be exercised and would hide the real rules among noise.

If a future bug elsewhere did pass an invalid cart, the result would be whatever the arithmetic produces; the order would then fail the payment provider's own checks or the finance team's reconciliation, both of which alert the on-call developer. The team prefers that loud failure downstream to a function that silently corrects bad data and lets an order through with a wrong amount.

The function also does not decide whether a cart may be checked out. Minimum order values, stock availability and shipping restrictions are enforced by the checkout service. A cart that would not pass checkout still gets a correct summary, because the cart drawer shows figures for carts that are not ready yet.

No warnings or messages are returned. The four amounts are the complete output, and their meaning is fixed by this specification. Callers that want to explain an amount to the customer, for example why a code had no effect, work that out from the amounts and the cart themselves.
