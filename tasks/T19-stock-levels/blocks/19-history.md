## Change history

- **v1.0**: first version, written when Packwell replaced the spreadsheet-based stock sheets. Supported receipts and shipments for a single warehouse, `"DEN-1"`, and returned a flat object keyed by SKU.
- **v1.1**: result changed to be keyed by warehouse and then by SKU when the Salt Lake City warehouse opened. Transfers added as a movement kind with `from` and `to` codes.
- **v1.2**: voided movements ignored. Before this change, a voided shipment still reduced stock, which caused a series of unnecessary purchase orders after a scanner fault double-posted a week of shipments at `"SLC-2"`.
- **v1.3**: SKU normalisation added after the supplier import started delivering lowercase SKUs, which briefly split several popular products into two rows on the replenishment dashboard.
- **v1.4**: returns added as a movement kind, together with the returns desk screen. Before this, returns were entered as receipts with a special purchase order number, which made the purchasing reports unreliable.
- **v1.5**: zero entries and empty warehouses removed from the result to reduce the size of the web store payload. The reconciliation job was updated at the same time to treat missing SKUs as zero.
- **v1.6**: movements with quantities that are not positive integers are skipped instead of being rounded. The rounding had silently turned a supplier's case quantities into wrong unit counts for a whole season.
- **v1.7**: negative stock reported as is instead of being clamped to zero, at the request of the operations team, who need to see negative figures to find posting mistakes.
- **v1.8**: same-warehouse transfers documented as having no effect, after a review found a handful of them in the log from the old transfer screen.

The module is owned by the inventory platform team. Changes to the rules in this specification require sign-off from operations and finance, because both teams rely on the numbers for planning and reporting.
