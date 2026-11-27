## Purity

`estimateDelivery` is a pure function. It must not modify the order object or its `holidays` array, which callers share between many orders: the checkout service builds the holiday list once per request and attaches the same array to every estimate it computes on that page, including the hypothetical estimates shown for the other service levels.

The function has no side effects. It does not log, write files, call the network, read environment variables, or read the current date or time. Everything it needs is in its single argument. It must not keep state between calls, such as a cached holiday set or a cached result per order id; an earlier version cached the parsed holiday list in a module-level variable, and estimates kept using last year's holidays until the service was restarted.

Calling the function twice with the same input must give the same result, and calling it with a frozen order and a frozen holiday list must work. The tests do exactly that.

Do not clone or defensively copy the order. Reading its fields is enough. Building a `Set` from the holiday list inside each call is fine, because it is local to that call and discarded afterwards.

The function is synchronous and returns a plain string, never a promise. The checkout page calls it three times per page view, once per service level, to show the customer all options side by side, and it does so during server-side rendering, where awaiting would complicate the page code for no benefit.

Helper functions should be private to the module and pure as well, which also makes them easy to reason about in review: a helper that finds the next business day should take a date and a holiday set and return a date, nothing more. Only `estimateDelivery` and the declared types are exported.
