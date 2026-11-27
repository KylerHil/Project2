## End date

A schedule with a fixed-term contract has an `endDate`, the last date on which an invoice may be issued. No occurrence after `endDate` is produced. An occurrence exactly on `endDate` is allowed: the end date is inclusive, matching how contract end dates are written on paper.

Because occurrences are produced in increasing order, the first occurrence after the end date means the schedule is finished. The function then stops and returns the occurrences found so far, even if that is fewer than `count`. The caller can tell that the schedule has finished by comparing the length of the result with the count it asked for, and the schedule editor uses exactly that to display "ends after N invoices" instead of "and so on".

When `endDate` is `null`, the schedule has no end, and only the count and the horizon limit how many occurrences are produced.

An end date before the start date is legal and produces an empty result. This happens in practice when a business owner sets up a schedule for a contract that was cancelled before it began; Hollis keeps such schedules for the audit trail rather than deleting them. An end date equal to the start date produces at most one occurrence, and only if the occurrence for the first candidate month falls exactly on that date.

The end date is compared with occurrence dates, not with candidate months. A monthly schedule on the 20th with an end date of 2026-06-10 produces its May occurrence but not a June one, even though June is a candidate month that begins before the end date.

Skip dates and the end date are independent: a skip date after the end date has no effect because the schedule never reaches it, and a skip date on the end date removes that final occurrence without extending the schedule.
