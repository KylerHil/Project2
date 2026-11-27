## Performance

Carts are small. The median cart has three lines and no discount codes, and the largest cart ever recorded had forty-one lines, placed by a landscaping business stocking a new office. Discount codes rarely number more than two. The function is called on every change in the cart drawer, on every load of the checkout page, twice more when the checkout compares shipping methods, and once when the order is created. Even at peak, during the spring planting season, this amounts to a few hundred calls per second across all servers, plus calls in customers' browsers.

A single pass over the lines and a single pass over the codes is the expected shape of the implementation, and it is far faster than anything else in the request. There is no need to sort lines or codes, to build indexes, or to precompute anything. Readability is much more important than speed here, because the commercial team reviews changes to this module and needs to follow the logic.

The function must not allocate large structures. A small set of codes already seen, used to skip duplicates, is fine. Copying the cart, converting amounts to strings, or building intermediate arrays for every line is unnecessary, though none of it would be a problem at these sizes; reviewers will simply ask for the simpler version.

Because the function runs in the browser on low-end phones, it must be synchronous and must finish without yielding. It must not return a promise or schedule any work. The cart drawer calls it during rendering, and an asynchronous result would show stale figures for a frame.

The result does not depend on the order of lines or codes beyond the rule that the first occurrence of a repeated code is the one that counts. Shuffling lines never changes any amount, and implementations must not rely on lines being grouped by product or category, or on codes being sorted by kind.
