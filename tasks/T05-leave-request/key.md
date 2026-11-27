## Maximum request length

A single leave request may cover at most 14 calendar days. Count every calendar day from `startDate` to `endDate`, including both the start day and the end day, whether or not they are weekends or public holidays. For example, 2026-03-01 to 2026-03-14 is 14 days and is allowed, while 2026-03-01 to 2026-03-15 is 15 days and must produce an error with code `"SPAN_TOO_LONG"`. Longer absences are entered as several separate requests.
