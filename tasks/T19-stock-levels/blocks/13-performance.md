## Performance

The full movement log contains about 1.8 million movements, growing by roughly 4,000 per working day and considerably more during the pre-season rush in March and April. The nightly reconciliation job calls `stockLevels` once with the entire log, so the function must handle inputs of that size comfortably within a few seconds on a single core.

A single pass over the input with a nested object or `Map` keyed by warehouse and SKU is the expected approach. The work per movement should be constant: normalise the SKU, check the status and quantity, and add or subtract from one or two running totals. A final pass over the collected totals removes zero entries and empty warehouses. The total cost is linear in the number of movements plus the number of distinct warehouse and SKU pairs.

Avoid approaches that are quadratic in the number of movements, such as filtering the whole list once per SKU or once per warehouse, or searching the result for an existing entry with a linear scan. With around 40,000 active SKUs, a quadratic approach would take hours. Sorting the input is unnecessary and should be avoided as well, both for speed and because the input must not be modified.

Memory use should be proportional to the number of distinct warehouse and SKU pairs, not to the number of movements. Do not build intermediate arrays holding a copy of every movement, and do not group movements into per-SKU lists before summing them.

The web store endpoint calls the function far more often but with much smaller inputs, because it only loads the movements for the warehouses near the customer and caches the result for a minute. For those calls, overhead such as creating closures inside the loop does not matter. The important property is that the worst case, the nightly job, stays linear.

There is no need for streaming, worker threads or asynchronous processing. The function is synchronous and returns its result directly.
