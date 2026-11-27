## Performance

`slaDeadline` is called often, but each call is small. The dashboard calls it for every visible ticket when the queue is refreshed, which is at most a few hundred calls every thirty seconds per engineer. The breach notifier calls it once per open ticket every five minutes. The monthly report calls it for every ticket opened in the month, which for the largest desk is about twenty thousand calls in one batch. None of these callers is sensitive to a few microseconds per call.

The largest response budget is 2400 SLA minutes, which is five business days. Even with weekends in between, the clock never has to walk more than a couple of weeks of dates, so a loop that steps one date at a time is perfectly adequate. Do not try to optimise this with arithmetic shortcuts at the cost of clarity.

Date handling should stay in plain strings and integers. Splitting a `"YYYY-MM-DD"` string, computing a weekday with `Date.UTC`, and formatting the next date back into a zero-padded string are all cheap operations, and they avoid the overhead and the time-zone pitfalls of keeping `Date` objects around. Zero-padded date strings also compare correctly with ordinary string comparison, which is convenient when checking whether one date comes before another.

Do not add caching across calls, such as remembering the results for a ticket id or precomputing a table of business days for the whole year at module load. The calendar objects are shared and may be updated by the admin console between calls, and a stale cache would silently produce wrong deadlines. The cost of recomputing a deadline from scratch is negligible compared with the database query that loaded the ticket in the first place.
