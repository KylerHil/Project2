## Invalid candidate shifts

The candidate shift often comes straight from the roster board, where a manager can drag the end of a shift to change its length. While dragging, the board calls the function to colour the shift red or green, and it is possible for the end to be dragged to or before the start.

If the candidate's `end` is less than or equal to its `start`, the function returns `ok: false` with exactly one reason, `"INVALID_SHIFT"`, and checks nothing else. A shift with no length cannot be worked, and every other rule would give meaningless answers for it, for example a negative contribution to the weekly limit.

The status of the candidate itself is not checked. The board only offers scheduled shifts for assignment, and the swap workflow sometimes checks a cancelled shift to see whether it could be reinstated with a particular worker, so a candidate marked `"cancelled"` is checked by the same rules as a scheduled one.

Likewise, the candidate's own `workerId` is ignored. The candidate is checked for the worker passed as the first argument, whether the shift is currently open, assigned to that same worker, or assigned to somebody else. The caller makes the assignment afterwards if the result is positive.

The candidate's role is not checked against a list of known roles. Roles are defined in the HR system and change from time to time; an unknown role simply will not appear in any worker's `roles`, so the role rule rejects it in the usual way.

Shifts longer than 24 hours are not invalid as far as this function is concerned. They do not occur in practice, since the roster board limits shift length, and the weekly limit catches any absurd value in the rare case that one appears through the public API.

`"INVALID_SHIFT"` is the only reason that stops the check early. All other reasons are collected together.
