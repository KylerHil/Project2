## Callers

`estimateDelivery` and its results are used in several places, all inside the monorepo.

The **checkout page** shows the customer one estimated delivery date for each service level before payment. It builds an order description from the basket, the delivery address, the gift wrap option and the current warehouse-local date and time, attaches the holiday list from settings, and calls the function once per service level. The dates appear next to the prices, for example "Standard, £4.95, arrives Thursday 23 April". The page formats the date for display; the function only provides it.

The **order service** calls the function once when an order is created, with the order date and minute recorded at payment, and stores the result on the order record as the promised delivery date. Because payment can take a little while to complete, the date and minute used here are those of payment, not of the moment the checkout page was opened, and the stored estimate may occasionally differ from the one shown on the checkout page. This is known and accepted.

The **order confirmation email** prints the stored promised date. It does not call the function itself, so changes to the function never alter dates in emails that have already been sent.

The **customer service tool** recomputes the estimate from the stored order fields when an agent opens an order, and shows the processing date, ship date and transit days next to it so that the agent can explain it. If the recomputed date differs from the stored one, the tool warns the agent that the stored date was changed by hand.

The **nightly promise report** compares the stored promised date with the carrier's actual delivery scan for every recent order. It does not call the function for new estimates; it only reads stored values. It is listed here because changes to the function directly affect its results.
