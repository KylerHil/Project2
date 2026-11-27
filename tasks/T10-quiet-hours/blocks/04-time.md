## Time representation

All times in this module are integers called local minutes. A local minute counts minutes from 2000-01-01 00:00 in the user's own local wall-clock time. Minute 0 is midnight at the start of 1 January 2000, minute 1440 is midnight at the start of 2 January 2000, and so on. Every day is exactly 1440 local minutes long, and days always begin at a multiple of 1440.

The conversion from real instants to local minutes happens in the event service, which knows the user's time zone. The calendar view, the reminder settings and the notification text all speak in the user's local time, so it is convenient to do all calculations in that frame. Because each local day is always 1440 minutes long, the function never has to deal with daylight saving transitions, time zone offsets or leap seconds. Converting back to a real instant for delivery is the notification service's job.

Two derived values are useful in the calculation:

- The **day start** of a local minute `t` is `t - (t % 1440)`, the midnight at the beginning of its day.
- The **minute of the day** of `t` is `t % 1440`, from 0 to 1439. For example, 14:30 is minute of the day 870, and 07:00 is 420.

The function must not use JavaScript `Date` objects, `Date.now()`, or any time zone information. All the information it needs is in the integers it receives. In particular, it must not read the current time to decide whether a reminder is in the past; that decision belongs to the notification service, which simply delivers overdue reminders at once.

All inputs are non-negative safe integers, and all results are also non-negative safe integers. Results never need to be fractional, and implementations should use integer arithmetic throughout rather than dividing and rounding floating-point values.
