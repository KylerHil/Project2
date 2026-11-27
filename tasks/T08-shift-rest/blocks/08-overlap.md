## Double booking

A worker cannot be on two shifts at the same time. If the candidate shift overlaps any of the worker's active shifts, the result includes the reason `"OVERLAP"`.

Two shifts overlap when there is at least one minute during which both are in progress, that is, when each starts before the other ends: `a.start < b.end && b.start < a.end`. Containment counts as overlap, as does partial overlap at either end and two shifts with identical times. Two shifts that merely touch, where one ends at exactly the minute the other starts, do not overlap and are not reported as `"OVERLAP"`.

Overlap is checked against every active shift, not only the nearest one. Even if several active shifts overlap the candidate, `"OVERLAP"` appears in the result only once.

The rule applies regardless of role or home. A worker on a kitchen shift at one home cannot also be on a care shift at another home at the same time, even if they hold both roles.

Most overlaps found in practice come from the gap filler racing with a manager: the manager assigns a worker by hand while the gap filler, working from a slightly older copy of the roster, proposes the same worker for an overlapping open shift. The final save repeats the check against the latest roster, which is why the function must be reliable on every call rather than relying on the board's earlier colouring.

Night shifts cross midnight and often cross from Sunday into Monday, and therefore from one roster week into the next. Because times are plain minutes, no special handling is needed for overlap: a night shift from 19:30 on Sunday to 07:30 on Monday overlaps a Monday day shift starting at 07:00, and the comparison above finds it without any knowledge of days or weeks.
