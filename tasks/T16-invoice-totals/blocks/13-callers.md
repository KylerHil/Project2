## Callers

Four parts of Ledgerline call `invoiceTotals`, and each of them displays or transmits its result without any further calculation.

The **order screen** is used by account managers to create and edit draft invoices. It shows the lines in a table and, below the table, a totals area with the subtotal, the tax breakdown, the tax and the total. Every change to a line triggers a new call, and the totals area is re-rendered from the result. If the function throws, the totals area shows the error message instead.

The **trade portal** lets customers place orders themselves. Before a customer confirms an order, the portal shows an order preview with the same totals as the invoice will have. The portal calls the function through Ledgerline's internal API with the lines of the basket and the tax rates for the current date. Customers have complained in the past when the preview total differed from the invoice by a cent, which is one reason why every caller must use this function instead of computing totals itself.

The **invoice document generator** produces the PDF tax invoice. It prints the lines, then the net total, the tax breakdown, the tax and the total due, all taken from the result. It also prints the tax rate next to each code in the breakdown, read from the same `taxRates` record that it passed to the function.

The **payment reminder job** sends e-mails for overdue invoices, quoting the total due. It recomputes the result from the stored lines and rates rather than storing totals, which has the benefit that a fix to the stored data is reflected immediately.

The **accounting export**, described separately, is the fifth consumer of the same results, and the most demanding one, because its figures are checked against the tax return.

None of these callers adjust the figures, round them again, or recompute any of them from the others.
