## Change history

The cart calculation has evolved with the shop. The summary below lists behavioural changes; refactorings without visible effect are left out.

- v1.0: totals computed separately in the cart drawer and at checkout, in floating-point dollars. The two occasionally disagreed by a cent.
- v1.1: all amounts converted to integer cents after the payment provider rejected a batch of orders for one-cent mismatches.
- v1.2: discount codes introduced, initially limited to one fixed-amount code per cart.
- v1.3: percent codes added for the first spring sale, with rounding to the nearest cent and halves rounded up.
- v1.4: multiple codes allowed. The first implementation applied percent codes one after another to the reduced amount, which customers found confusing; it was changed within a week to calculate every percent code from the subtotal and add the results.
- v1.5: repeated codes counted once, after a customer entered the same welcome code three times and received triple the discount.
- v1.6: the discount limited to the subtotal, after a large apology code produced a negative total that the payment provider refused.
- v1.7: express shipping introduced alongside standard shipping, with its own flat rate.
- v2.0: the logic consolidated into this single pure function shared by the server and the browser, and the result reduced to the four amounts used today. The previous result also included a formatted dollar string, which was moved to the front end.

Ideas under discussion include category-specific codes, gift wrapping as an optional paid extra, and a loyalty programme that would give returning customers points redeemable against future orders. None of them is scheduled, and none should influence the current implementation. When any of them is approved, the commercial team will write the rules first, and this document will be updated before the code changes.
