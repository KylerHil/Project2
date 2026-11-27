## Purity

`invoiceTotals` is a pure function. Its result depends only on its two arguments. It does not read the clock, the environment, configuration files or any other state, it does not log, and it does not write anywhere. In particular, it does not look up tax rates itself: the caller passes the rates in force for the invoice date, and the function uses exactly those.

The function must not modify its arguments. The `lines` array and every line object in it, and the `taxRates` record, must be left exactly as they were. The order screen keeps the line objects in its state and re-renders them after the totals have been computed, and the accounting export iterates over the same line objects again after calling the function, so any modification would be visible to the user or would corrupt the export. Tests check this by freezing the arguments before every call.

Sorting the lines, for example to group them by tax code, must therefore be done on a copy, if it is done at all. In practice no sorting is needed: a single pass over the lines in their original order, accumulating amounts as it goes, is enough to produce every figure in the result, and keeping the original order is what makes the tax breakdown come out in order of first appearance without further work.

Two calls with equal arguments always return equal results. The invoice document is regenerated from stored lines whenever a customer downloads it again, sometimes years later, and it must show exactly the same figures as when it was first issued. Since the stored tax rates for the invoice date never change after the fact, the function's purity is what guarantees that.

The result object is created by the function and owned by the caller, who may modify it. The function keeps no reference to it after returning, and no caching of results takes place between calls.
