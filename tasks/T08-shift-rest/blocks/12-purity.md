## Purity

`canAssignShift` is a pure function. It must not modify the worker, the worker's `roles` or `unavailable` arrays, the candidate shift, the `existingShifts` array, or any shift in it. The roster board keeps all of these in its state store and calls the function many times per second while the manager drags a shift around, and the gap filler shares the same arrays across thousands of checks. An accidental write, such as sorting `existingShifts` in place, would silently corrupt the board's view of the roster.

The function has no side effects. It does not log, write files, call the network, read environment variables, or read the current time. Everything it needs is in its three arguments.

Calling the function twice with the same arguments must give equal results. The final save on the roster board repeats the check that coloured the shift green a moment earlier, and the two must agree for the same roster.

The function must not keep state between calls. In particular it must not cache the worker's shifts or weekly totals in a module-level variable; an earlier version of the gap filler did that to save time, and it went on using shifts that had been cancelled in the meantime. If caching is ever needed for performance, it belongs in the caller, which knows when the roster changes.

Do not clone the inputs defensively. Reading them is enough, and filtering `existingShifts` into a new local array of active shifts is fine because that array belongs to the call. Tests pass frozen workers, frozen shifts and frozen arrays to make sure that nothing is written.

The function is synchronous and returns the result directly, never a promise. Only `canAssignShift` and the declared types are exported from the module; helpers stay private and should be pure as well.
