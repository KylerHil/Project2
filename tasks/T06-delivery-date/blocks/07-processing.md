## Processing date

The processing date is the business day on which pickers take the order's items from the shelves. It is the first business day on or after the day on which the order is placed. An order placed on a business day can therefore be processed that same day, and an order placed on a Saturday, a Sunday or a holiday waits for the first business day that follows.

For example, with no holidays, an order placed in the morning of Wednesday 2026-04-15 has processing date 2026-04-15. An order placed on Saturday 2026-04-18 has processing date Monday 2026-04-20. If Monday 2026-04-20 were a holiday, it would be processed on Tuesday 2026-04-21 instead.

The processing date is not stored or returned. It is an intermediate value inside the estimate, from which the ship date and then the delivery date are derived. It is described separately because the warehouse team thinks in these terms, and because the customer service tool shows a similar breakdown when an agent explains an estimate to a customer.

The processing date does not depend on the service level or the zone. Express orders are not picked earlier than standard or economy ones; they are simply handed to a faster carrier service. Nor does it depend on stock: Fernbrook Supply only sells items that are on the shelf, and the website removes products from sale when stock reaches zero, so there is no back-order delay to model. Pre-orders for seasonal seed collections are sold through a separate campaign tool with its own fixed dispatch date and never reach this function.

Order volume does not affect processing either. During the spring peak the warehouse adds temporary staff and extra shifts rather than letting orders queue for days, and operations prefer to absorb a bad day than to show customers a moving target. If that ever changes, a capacity rule would be added here deliberately.
