## Callers

Several parts of the shop use `cartTotal`, and all of them depend on it returning the same figures for the same cart.

The cart drawer is the slide-out panel that opens when a customer adds an item. It shows the lines, the "Items" figure from `subtotalCents`, any discount, the shipping charge for the currently selected method and the total. It calls the function in the browser every time the customer changes a quantity, removes a line or switches the method.

The checkout page shows the same figures in a summary column next to the address and payment forms. It calls the function on the server when the page loads, and again in the browser when the customer enters a discount code or changes the shipping method. When the customer is choosing between methods, the page calls the function once for each method so that both totals can be shown side by side.

The order service calls the function on the server when payment is authorised, immediately before creating the order record. It stores all four amounts with the order and sends `totalCents` to the payment provider. If the stored total differs from the amount the customer saw on the checkout page, the order service cancels the payment and asks the customer to review the cart again; this safeguard has not been triggered since the logic was consolidated into this function.

The order confirmation email reads the stored amounts from the order record rather than calling the function again, so that the email always matches what was charged even if the rules change later.

The back office uses the stored amounts when customer service looks at an order. Refunds for individual lines are calculated by the refunds module, which has its own rules and does not call this function. Finally, the weekly promotions report reads the stored `discountCents` of every order to estimate what each campaign cost the shop.
