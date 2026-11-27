## Where a schedule begins

The candidate months of a schedule start with the month that contains `startDate`. That month is always the first candidate month, whatever the interval, so a quarterly schedule starting on 2026-02-10 has candidate months February, May, August and November of 2026, then February 2027 and so on.

No occurrence may fall before `startDate`. In the first candidate month, the occurrence date for that month is compared with `startDate`: if it is on or after `startDate`, it is the first occurrence; if it is earlier, that month produces nothing and the schedule continues with the next candidate month. Later candidate months are never affected by this, because their dates are always after `startDate`.

For example, a monthly schedule on the 15th that starts on 2026-03-10 has its first occurrence on 2026-03-15. The same schedule starting on 2026-03-15 also begins on 2026-03-15, since an occurrence on the start date itself is allowed. Starting on 2026-03-20, its first occurrence is 2026-04-15. For a quarterly schedule on the 15th starting on 2026-03-20, the first occurrence is 2026-06-15, because the next candidate month after March is June, not April.

The candidate months are not realigned to the first occurrence. In the last example the schedule continues with September and December, three months after each previous candidate month, exactly as it would have if March had produced an occurrence.

Business owners sometimes ask why the first invoice of a new quarterly contract is three months away. The schedule editor answers that question by showing the preview, and support staff explain that the start date should be set on or before the first desired invoice date. The function should not try to be clever here, for example by moving the first candidate month forward to the next month that would produce a date; the documented behaviour is what businesses have relied on since the first release.
