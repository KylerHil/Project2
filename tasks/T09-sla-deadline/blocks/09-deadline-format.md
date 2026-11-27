## Deadline at closing time

The function returns a `Deadline` object with a `date` and a `minute`. The minute is always a value from 540 to 1020 inclusive, because a deadline is always the end of some SLA minute and SLA minutes only exist inside business hours. A deadline never falls at night or on a day that is not a business day.

A budget that runs out at exactly the end of a business day produces a deadline of 17:00 on that day, which is `minute: 1020`. It must not be reported as 09:00 on the next business day, even though no SLA minute passes between those two moments. The two values mean the same thing to the SLA clock, but they do not mean the same thing to a customer: the portal shows the deadline in plain words, and "Tuesday 17:00" is what the contract promises, while "Wednesday 09:00" looks like a broken promise and generates complaints. The breach notifier also relies on this, because it sends reminders to the team lead an hour before the deadline, and that reminder must arrive during working hours on the right day.

For the same reason, a deadline is never at minute 540. A deadline at the start of business hours would mean a budget of zero, and every budget in the table is positive, so the earliest possible deadline is at least one minute after a clock start.

The `date` in the result is a `"YYYY-MM-DD"` string in the same zero-padded form as the input. The returned object should be a new plain object with exactly the two fields `date` and `minute`. Do not return a class instance, and do not add extra fields such as the clock start or the number of days used, even if they would be convenient for debugging; the report service serialises the result directly into its output files and compares it field by field with stored values.
