## Promotions and discount codes

The commercial team runs a steady programme of promotions. Seasonal codes such as `"SPRING10"` and `"AUTUMNBULBS"` are published in the newsletter and on social media. Welcome codes are emailed to new subscribers. Customer service hands out fixed-amount codes as apologies, and partner codes are printed in gardening magazines. Every code is created in the promotions tool by a member of the commercial team, who sets its kind, amount, validity dates, usage limits and any customer restrictions.

When a customer types a code at checkout, the promotions service checks that it exists, that it is currently valid, that it has not reached its usage limit, and that the customer is allowed to use it. Only codes that pass these checks are added to the cart's `discountCodes` array, together with the kind and amount that were in force at that moment. This function therefore never needs to know about validity dates, limits or restrictions; it trusts the codes it is given and only works out what they are worth.

Codes are matched case-insensitively by the promotions service, which is why customers can type `"spring10"` and still get the `"SPRING10"` promotion. The text stored in the cart is whatever the customer typed, so the same promotion can appear with different capitalisation if a customer enters it twice.

Usage is counted when an order is created, not when a code is added to a cart, so a code can sit in many carts at once. The order service records each distinct code once per order, which matches the rule that a repeated code counts only once.

The commercial team has asked for future support for codes that apply only to particular product categories and for "buy two, get one free" offers. Neither is scheduled. When they are added they will be new kinds of code with their own sections in this document, and the existing kinds will keep working exactly as described here.
