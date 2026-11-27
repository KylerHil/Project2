## Effect of each movement kind

Movements change the stock of exactly one SKU, in one or two warehouses. The function must apply these effects for the movements that count towards stock:

- A **receipt** increases the stock of its SKU in its `warehouse` by its quantity. Receipts are the main way stock enters the network; most of them correspond to a supplier purchase order.
- A **shipment** decreases the stock of its SKU in its `warehouse` by its quantity. A shipment is recorded when the carrier scans the parcel at the dock, not when the order is placed, so reserved but unshipped orders never appear as movements.
- A **transfer** decreases the stock of its SKU in the `from` warehouse by its quantity and increases the stock of the same SKU in the `to` warehouse by the same quantity. The two halves of a transfer are recorded as a single movement even though the truck may take a day or more to arrive; Packwell treats the goods as arriving immediately for stock purposes.
- A **return** records a parcel that a customer sent back and that was checked in at the returns desk of its `warehouse`. Every return names exactly one SKU and the number of units in the parcel.

Stock levels are the sum of these effects over all counted movements, grouped by warehouse and then by SKU. A warehouse only appears in the result because of movements that mention it; there is no master list of warehouses passed to the function, and the function must not invent entries for warehouses or SKUs that no movement refers to.

There are no other kinds of movement. Write-offs, stock adjustments after cycle counts and supplier claims are handled by separate workflows in Packwell and are deliberately not represented as movements in this log. If a future kind is added, it will come with its own rules and an updated signature, so the implementation does not need a fallback branch for unknown kinds beyond what TypeScript's exhaustiveness checking already gives.
