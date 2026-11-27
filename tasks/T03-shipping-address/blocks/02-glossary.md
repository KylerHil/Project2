## Glossary

- **Address**: the delivery address of an order, passed to `validateAddress` as an `Address` object. Every field is a string.
- **Recipient**: the name printed on the label, usually a person, sometimes a business name such as a workshop or a scout troop.
- **Address lines**: `line1` and `line2`. `line1` is the first line printed under the recipient's name; customers normally enter the street and house number there. `line2` is optional and is used for apartment numbers, building names, floors, or "attention of" notes.
- **Region**: the state, province or similar subdivision. It is needed for the United States and Canada and is ignored elsewhere.
- **Postal code**: the ZIP code in the United States, the postal code in Canada, the Postleitzahl in Germany, and the postcode in the Netherlands.
- **Country code**: a two-letter ISO 3166-1 code in capital letters, such as `US` or `DE`.
- **Supported country**: one of the four countries Northbank ships to.
- **Shipping method**: one of `"standard"`, `"express"` and `"economy"`. Each has its own carrier, price and delivery promise.
- **Validation error**: an object with a `field` and a `code` describing one problem. The field is the name of an address field, or `"method"` for a problem with the shipping method itself.
- **Hold queue**: the list of marketplace orders that failed validation and are waiting for a customer service agent to fix the address.
- **Label**: the shipping label printed at the warehouse. Carriers impose limits on what can be printed on it, which is the source of several rules.

These terms are used the same way in the code, the tests, the customer service handbook, and this document. If you introduce a new term in the code, add it here so that the warehouse and customer service teams understand the error reports they receive.

Note that "valid" in this document always means valid for the chosen method; the same address may be valid for one method and not for another.
