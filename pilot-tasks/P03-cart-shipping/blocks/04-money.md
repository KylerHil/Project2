## Money in integer cents

All amounts are integers counting cents. A product priced at $12.99 has a unit price of `1299`, and an order total of $54.10 is `5410`. The function receives integers and must return integers; it must never return fractional cents, `NaN` or floating-point results such as `5409.999999`. Formatting amounts as dollars with a currency symbol and two decimal places is done by the front end and the email templates, never by this function.

Working in integer cents was a decision taken after an incident in the shop's first year, when a sum of floating-point dollar amounts was rounded differently by the cart and the payment request and the payment provider rejected a batch of orders for a one-cent mismatch. Since then every amount in the code base is an integer number of cents from the moment it is read from the database until it is shown to a person.

Addition, subtraction and multiplication of integer amounts by integer quantities are exact in JavaScript as long as the results stay within the safe integer range, which they always do for a shop of this size: even an implausibly large cart is worth far less than a billion cents. The only operation in this module that can produce a fraction is applying a percentage, and the rounding rule for that is stated together with the discount codes. Every other step is exact and needs no rounding.

The shop sells only in US dollars, so there are no currency conversions and no currency field in the cart. Taxes are not part of the cart total; they are calculated by the payment provider from the shipping address after the customer has confirmed the order, and they appear only on the final receipt.

Implementations must not use any decimal or money library. Plain `number` arithmetic on integers is sufficient and is what the rest of the code base uses. Helper functions that convert to dollars and back are not needed and must not be introduced in this module.
