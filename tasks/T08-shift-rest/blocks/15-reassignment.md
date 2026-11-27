## Edits, reassignments and swaps

The candidate shift is not always a new or open shift. Three situations involve a candidate that already exists on the roster, and all of them are handled by the same rules without any special mode or flag.

When a manager **edits** an assigned shift, for example extending a day shift by an hour, the candidate is the edited version and keeps its `id`, while `existingShifts` still contains the stored version. The stored version is not an active shift because its `id` equals the candidate's, so the edited shift is compared only with the worker's other shifts, and its new length replaces its old length in the weekly total.

When a manager **reassigns** a shift from one worker to another, the candidate still carries the first worker's id in `workerId`, but the check is made for the second worker, passed as the first argument. The candidate's `workerId` is ignored, and the stored version, which belongs to the first worker, is not an active shift of the second worker anyway.

When two workers **swap** shifts, each check sees the shift the worker is taking over, while the worker's own shift that they are giving up is still on the roster as one of their active shifts. The swap workflow removes the outgoing shift from the list it passes in before calling the function, so the function does not need to know about swaps at all. This was a deliberate design choice: putting the knowledge of swaps into the caller kept the rules simple and identical for every situation.

In none of these situations does the function look at who is currently assigned to the candidate, or compare the result with any previous result. Each call is a fresh, complete check of one worker against one shift, given the roster as it currently stands.
