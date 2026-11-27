## Which existing shifts count

Only some of the existing shifts are relevant when checking a worker. A shift in `existingShifts` is one of the worker's **active shifts** when all of the following hold:

- its `workerId` equals the worker's `id`;
- its `status` is `"scheduled"`;
- its `id` differs from the candidate shift's `id`.

Every other existing shift is ignored completely by every rule. Shifts of other workers are irrelevant, since rules are about one worker's own time. Open shifts have no worker and are irrelevant for the same reason. Cancelled shifts no longer stand, so a worker whose shift was cancelled is free during that time again; this is how managers move a worker from one shift to another, by cancelling the first and assigning the second.

The third condition matters when a shift that is already assigned to the worker is being edited. The roster board passes the edited version as the candidate, while `existingShifts` still contains the stored version with the same `id`. Without the condition, the edited shift would clash with its own previous version, and a manager could never extend a shift by half an hour. The same happens during a swap, where the swap workflow checks each worker against the shift they are taking over while the roster still lists the old assignment.

Shifts at other homes count exactly like shifts at the worker's usual home. Workers who pick up an extra shift at a neighbouring home are bound by the same contract and the same physical limits, and the check is deliberately not filtered by home. The `Shift` type does not even carry a home field, because the function has no use for it.

Existing shifts are not sorted and may be in any order, and the list may contain thousands of entries from many workers. Implementations must not assume any order.
