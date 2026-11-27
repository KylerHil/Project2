## Glossary

- **Warehouse**: a physical building operated by Tallgrass, identified by a short code such as `"DEN-1"`, `"SLC-2"` or `"BOI-1"`. The first part of the code is the nearest airport, and the number distinguishes buildings in the same metro area.
- **SKU**: stock keeping unit, the identifier of one sellable product variant, for example `"TG-TENT-2P-GRN"` for a two-person tent in green. Different sizes and colours of the same product are different SKUs.
- **Movement**: one recorded change to inventory. Every movement has a kind, a SKU, a quantity, a date and a status. Most movements refer to one warehouse; transfers refer to two.
- **Receipt**: goods arriving at a warehouse from a supplier, usually checked against a purchase order at the receiving dock.
- **Shipment**: goods leaving a warehouse on an outbound order to a retailer or a web store customer.
- **Transfer**: goods moved by truck from one Tallgrass warehouse to another, for example to rebalance stock before the summer season.
- **Return**: goods sent back by a customer and checked in at the returns desk of a warehouse.
- **Condition**: the inspector's assessment recorded on every return, either resellable or damaged.
- **Stock level**: the number of units of one SKU that the movement log says a warehouse holds.
- **Posted / voided**: the status of a movement. Posted movements are live; voided movements were cancelled after being entered.
- **Cycle count**: a manual count of a shelf or bin, done by warehouse staff on a rotating schedule and compared with Packwell's figures by the reconciliation job.
- **Replenishment**: the process of reordering stock from suppliers when levels run low. Replenishment thresholds are configured per SKU and are not part of this function.
- **Bin**: a numbered shelf location inside a warehouse. Packwell tracks bins for picking routes, but stock levels are reported per warehouse, never per bin.

These terms are used consistently in the code, in the database schema and throughout this document.
