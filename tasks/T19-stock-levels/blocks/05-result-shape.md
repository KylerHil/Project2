## Zero and empty entries

The result only lists stock that is actually there, or that the log says should be there. After all counted movements have been summed, any SKU whose stock level in a warehouse is exactly zero must be left out of that warehouse's object. A SKU that was received and then fully shipped therefore disappears from the result instead of showing a zero.

In the same way, a warehouse whose object would be empty after zero entries are removed must be left out of the result entirely. A warehouse that has shipped everything it ever received, or that only ever appeared in movements that do not count, does not appear as a key with an empty object.

If the input is empty, or if no SKU in any warehouse ends with a non-zero stock level, the result is an empty object `{}`. It is never `null` or `undefined`.

Only exactly zero is removed. Negative stock levels are real information and are kept, so that operations staff can see and investigate them. Positive stock levels are of course kept as well.

This rule exists because of the consumers. The web store endpoint serialises the result into JSON and sends it to browsers on every product page view, and the replenishment dashboard renders one row per entry. Before the rule was introduced, long-discontinued SKUs that had been sold out years ago produced thousands of zero rows, which made the dashboard slow and the payload large. The product team decided that a missing entry and a zero entry mean the same thing to every consumer, so the function should produce the smaller form.

Consumers that need to know about a specific SKU treat a missing key as zero. The reconciliation job, for instance, iterates over the union of SKUs in the cycle count and in the result, and uses zero for whichever side is missing. Implementations must therefore not add placeholder zeros for SKUs that were mentioned in the input but ended at zero; tests compare the whole result object with deep equality, so an extra key with value `0` is a failure.
