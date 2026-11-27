## Transfers between warehouses

Transfers move goods from one Tallgrass warehouse to another. They are planned by the inventory planning team, typically to rebalance stock ahead of a season or to consolidate slow-moving SKUs into a single building. A transfer is recorded as one movement with a `from` and a `to` warehouse code.

When a posted transfer with a valid quantity is counted, the function subtracts its quantity from the stock of its SKU in the `from` warehouse and adds the same quantity to the stock of that SKU in the `to` warehouse. Both halves always use the same normalised SKU. The receiving warehouse does not need to have appeared in any earlier movement; a transfer into a brand-new warehouse creates its entry in the result. Likewise, if the sending warehouse had no counted stock of that SKU, the subtraction produces a negative stock level there, which is reported like any other negative value.

A transfer whose `from` and `to` codes are identical is a data entry mistake that the transfer screen used to allow. It has no net effect: the same quantity is removed and added in the same warehouse. Such a transfer must not change any stock level and must not, on its own, create an entry for that warehouse or SKU. Implementations may either skip it outright or apply both halves, as long as the final result is the same.

Because warehouse codes are compared exactly, a transfer from `"DEN-1"` to `"den-1"` is treated as a transfer between two different warehouses, even though that would never happen with real data.

Transfers do not have a `warehouse` field, so code that reads `movement.warehouse` without first checking the kind will not compile under TypeScript's strict mode. The discriminated union is designed to make the two shapes impossible to confuse. In-transit stock is not modelled: there is no "on the truck" warehouse, and goods are counted at the destination as soon as the transfer is posted.
