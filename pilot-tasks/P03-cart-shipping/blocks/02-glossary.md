## Glossary

The Fernleaf team uses the following terms consistently in code, tickets and conversations with the commercial team. Using the same words avoids misunderstandings when a pricing question is escalated from customer service to developers.

- **Cart**: the set of items a customer intends to buy, together with the discount codes they entered and the shipping method they chose. A cart becomes an order when payment succeeds.
- **Line**: one entry in the cart, identified by a SKU, with a unit price and a quantity. A customer who adds the same product twice gets one line with a higher quantity, not two lines.
- **SKU**: the stock-keeping unit, a string such as `"PLT-MONSTERA-12"` that identifies a product variant. SKUs are opaque to this function.
- **Unit price**: the price of one item of a line, in cents, as agreed when the item was added to the cart.
- **Line amount**: the unit price multiplied by the quantity.
- **Subtotal**: the sum of all line amounts, before any discount codes or shipping charges are taken into account.
- **Discount code**: a code the customer typed at checkout, already checked against the promotions database. Each code is either a percentage or a fixed amount.
- **Discount**: the total reduction from all the discount codes in the cart, as an amount in cents.
- **Shipping method**: either `standard`, delivered by post in three to five working days, or `express`, delivered by courier the next working day.
- **Shipping charge**: the amount charged for delivery.
- **Total**: the amount the customer pays, which is the amount sent to the payment provider.
- **Commercial team**: the people who set prices, run promotions and decide shipping policy. They own the rules in this document; the developers implement them.
- **Back office**: the internal application used by customer service and warehouse staff to view and adjust orders.

All amounts in the code base are named with a `Cents` suffix, such as `unitPriceCents` or `totalCents`, so that nobody mistakes them for amounts in dollars. Function and variable names in new code should follow the same convention.
