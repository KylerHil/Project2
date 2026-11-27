## Shipping methods

The second argument, `method`, is the shipping method the customer chose. There are three:

- **standard**: tracked parcel delivered in three to six working days. Available to all four supported countries. It uses the national postal operator in each country, with Northbank's account at each one.
- **express**: next-working-day delivery by a private courier, with a two-hour delivery window announced in the morning. Available only to the United States and Canada, from the Salt Lake City warehouse. It needs a phone number for the recipient.
- **economy**: consolidated ground freight, slower than standard and cheaper for heavy items such as tool chests and tents. Available only to the United States.

If the country is supported but the chosen method is not available there, the result includes an error with the field `"method"` and the code `METHOD_UNAVAILABLE`. This error is always the last one in the array, after all field errors. When the country is missing or unsupported, no method error is reported, because the customer has to fix the country first and the list of available methods depends on it.

The web shop only offers the methods available for the selected country, so the method error mostly appears in the app, where an older version showed every method, and in the marketplace feed, where sellers sometimes promise express delivery to Germany. Those orders go to the hold queue, and the agent offers the customer standard shipping instead.

Prices and delivery promises for each method are calculated by the rates module, not by this function. The rates module calls `validateAddress` first, and if the result contains any error it does not quote a price for that method. The checkout page then greys out the method and shows the first error as the reason.

Methods are not ranked against each other, and the function does not suggest an alternative method. Choosing an alternative is a business decision that belongs to the checkout page and to customer service.
