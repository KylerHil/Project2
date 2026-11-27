## Project overview

Fernleaf is an online shop selling houseplants, seeds, pots, compost and gardening tools to customers across the country. It started as a single greenhouse with a mail-order catalogue and now ships around three thousand orders a week from two warehouses. The shop front, the checkout and the order management back office are all part of one TypeScript code base maintained by a small in-house team.

The `cartTotal` function computes the money summary of a shopping cart: the value of the goods, the reduction from any discount codes, the shipping charge and the amount the customer pays. It takes a `Cart` and returns a `CartTotal` with four integer amounts in cents. It is the single source of truth for these numbers. The cart drawer, the checkout page, the order confirmation email and the payment request all display or use the amounts it returns, so a customer always sees the same figures from the moment they open the cart until their card is charged.

Before this function existed, the cart drawer and the checkout each computed totals in their own way, and they disagreed in edge cases often enough that customer service had a canned reply for "the price changed at checkout". Consolidating the logic into one pure function removed that class of complaint and made the pricing rules reviewable in one place by the commercial team, who own them.

The function does not look up prices, check stock, validate discount codes against the promotions database, or decide which shipping methods are available for an address. All of that happens before it is called, and the cart it receives already contains the agreed unit prices, the accepted discount codes and the chosen shipping method. Its only job is to turn that cart into the four amounts, following the rules in this document.

This document describes those rules and the surrounding context. Sections on callers, operations and history are background only. When this document and an older comment in the code disagree, this document is correct.
