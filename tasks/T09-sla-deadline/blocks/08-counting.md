## Consuming the budget

Once the clock start is known, the function consumes the response budget one business day at a time. On the day of the clock start, the minutes available are those from the clock start up to 17:00. If the remaining budget fits within the minutes available that day, the deadline is on that day, at the clock start minute plus the remaining budget. Otherwise the available minutes are subtracted from the budget, and counting continues at 09:00 on the next business day with the rest of the budget, where a full 480 minutes are available.

For example, a standard-plan high-priority ticket (480 SLA minutes) whose clock starts at 14:00 on a Tuesday uses 180 minutes on Tuesday, from 14:00 to 17:00. The remaining 300 minutes start at 09:00 on Wednesday, so the deadline is Wednesday at 14:00 (minute 840). A standard-plan low-priority ticket (2400 SLA minutes) whose clock starts at 09:00 on a Monday uses all five days from Monday to Friday and has its deadline on Friday at 17:00.

Days that are not business days contribute no minutes at all and are skipped while counting, exactly as they are skipped when finding the clock start. A ticket whose budget is not used up by Friday afternoon continues at 09:00 on the following Monday. The time between 17:00 and 09:00 the next morning never counts, and neither does any part of a weekend.

Implementations may count day by day in a simple loop, as described above, or may compute the number of whole days directly and then step over the dates. Both are acceptable as long as the result is exactly the same. A day-by-day loop is preferred for readability, because the largest budget spans at most a handful of business days and performance is not a concern for this function.
