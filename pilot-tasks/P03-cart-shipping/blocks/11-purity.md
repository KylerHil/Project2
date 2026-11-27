## Purity

`cartTotal` is a pure function. Its result depends only on the cart it is given. It does not read the clock, the environment, configuration files or the database, it does not call the promotions service or the payment provider, and it does not log. Calling it twice with the same cart returns two equal results. The function is shared between the server and the browser, where the cart drawer calls it to update the figures as the customer changes quantities, so it must not depend on anything that exists in only one of those environments.

The function must not modify its input. The cart object, its `lines` array, each line, the `discountCodes` array and each code must be left exactly as they were. The cart drawer keeps the cart in its state store and re-renders when the store changes; an accidental write to the cart from inside `cartTotal` once caused an endless render loop in the browser that froze the page for customers. Tests pass deeply frozen carts so that any write throws.

In particular, deduplicating discount codes must not be done by removing entries from the input array, and the subtotal must not be cached on the cart object. If an implementation needs working data, such as a set of codes already seen, it must create that data inside the call and let it go when the call returns.

There must be no module-level mutable state. Constants such as the shipping rates may be defined at module level, since they never change. A previous version kept a cache of the last cart and its result to avoid recomputing in the cart drawer; it returned stale totals when a line's quantity was changed in place by an older part of the drawer, and the cache was removed. The computation is cheap enough that caching is never worthwhile.

Purity also means the function is safe to call speculatively. The checkout page calls it with both shipping methods to show the customer what each would cost, and the result for one method must not influence the result for the other.
