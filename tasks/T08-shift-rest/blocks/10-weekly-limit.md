## Weekly limit

Each worker's contract sets the maximum time they may be rostered in one roster week, given in `worker.maxWeeklyMinutes`. The candidate may not take the worker over that limit.

The rule works per roster week. The candidate belongs to the roster week that contains its `start`, `Math.floor(start / 10080)`. The rostered time for that week is the sum of the lengths (`end - start`) of every active shift whose `start` falls in the same roster week, plus the length of the candidate. If that total is greater than `maxWeeklyMinutes`, the result includes the reason `"WEEKLY_LIMIT"`. A total exactly equal to the limit is allowed.

Shifts are attributed entirely to the week in which they start, even when they run past Monday 00:00 into the next week. A Sunday night shift therefore counts in full towards the week that is ending, and nothing towards the week that begins during it. Payroll uses the same convention, and splitting shifts at midnight was rejected because it made the weekly totals on the roster board disagree with payslips.

Only the candidate's own week is checked. Active shifts in other weeks do not affect the result, even if those weeks are already over the limit; such situations can arise after a contract change and are dealt with by the manager.

Cancelled shifts, shifts of other workers and the stored version of the candidate do not count towards the total, because they are not active shifts. This means that extending an existing shift is checked correctly: the old length is excluded and the new length is included.

A limit of 0 is valid and means that the worker cannot be rostered at all in any week, which is how workers on long-term leave are represented. A candidate of any positive length then exceeds the limit.

`"WEEKLY_LIMIT"` does not stop the other rules from being checked.
