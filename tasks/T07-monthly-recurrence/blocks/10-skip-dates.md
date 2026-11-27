## Skip dates

Business owners can pause a schedule for individual dates, for example when a dance school closes for a month in summer or a cleaning customer is away. Each paused date is stored in `skipDates`. An occurrence whose date appears in `skipDates` is not returned.

A skipped occurrence does not count towards `count`. The function keeps going until it has found `count` occurrences that are not skipped, or until the end date or the horizon stops it. So a monthly schedule on the 1st starting on 2026-01-01 with skip date 2026-02-01 and a count of 3 returns 2026-01-01, 2026-03-01 and 2026-04-01.

Skip dates are matched by exact date string against the occurrence dates the schedule actually produces. A skip date that is not an occurrence date has no effect at all: it does not remove a nearby occurrence, it does not skip the whole month it falls in, and it does not shift any later occurrence. Business owners occasionally enter the wrong day by mistake, and the preview in the schedule editor makes the mistake visible because the occurrence they meant to remove is still shown.

The list is maintained by hand and has the usual problems of such lists:

- it is not sorted;
- it may contain the same date twice;
- it may contain dates before the start date or after the end date, which never match;
- it may be empty, which is the case for most schedules.

None of these affect the result beyond the matching described above. Building a `Set` from the list once per call is a sensible way to make the lookups cheap.

Skipping never changes the candidate months. Months continue to be visited at the regular interval, and a skipped occurrence simply leaves a gap in the result. The next invoice is issued on the schedule's next regular date, not one interval after the skipped one, which would amount to the same thing anyway, and not on the day after the skipped date.
