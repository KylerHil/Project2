## Voided movements

A movement whose `status` is `"voided"` must be ignored completely. It does not increase or decrease any stock level, it does not create a warehouse or SKU entry in the result, and it is not inspected for any other rule. Only movements whose `status` is `"posted"` are counted.

Movements are voided rather than deleted because Packwell's movement log is append-only for audit reasons. When a receiving clerk scans the same pallet twice, or a shipment is recorded against the wrong order and the parcel never actually leaves the dock, a supervisor voids the incorrect movement and, if needed, a corrected one is entered as a new posted movement with a new id. Both the voided and the corrected movement stay in the log forever, and both are passed to `stockLevels` by most callers, because the database query that feeds the function does not filter by status.

This means that inputs routinely contain pairs of movements that look like duplicates, differing only in status and id. The function must not try to detect or merge duplicates on its own; the status field alone decides whether a movement counts. Two posted movements with identical content and different ids are both counted, because the warehouse really did receive or ship those goods twice.

Voiding applies to every kind of movement in the same way. A voided transfer affects neither the sending nor the receiving warehouse. A voided return affects nothing, whatever else is recorded on it. A voided receipt with a malformed quantity is simply ignored and is not treated as an error.

Voiding cannot be undone. A movement that was voided by mistake is re-entered as a new posted movement. As a result, the function never needs to look at the history of a movement's status, and there is no "unvoided" state to handle. The status values are exactly `"posted"` and `"voided"`, compared as exact strings.
