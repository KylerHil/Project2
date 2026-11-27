## Half days

Employees may ask for half a day off, typically for a dental appointment or a school event. A half-day request has `halfDay` set to `true`. Half days only make sense within a single day: the rota planner and payroll both model a half day as the morning or afternoon of one specific date, and there is no way to represent "half of each day" across a longer absence.

Therefore, when `halfDay` is `true`, `startDate` must equal `endDate`. If `halfDay` is `true` and the two dates differ, the function reports an error with code `"HALF_DAY_MULTI_DAY"`. When `halfDay` is `false`, this rule has nothing to say, and a single-day full-day request is of course fine.

Half days are allowed for every leave type. Sick leave is often half a day when an employee goes home at lunchtime, and unpaid half days are used for jury service in some regions. The policy has no setting that disables half days, so there is no interaction with `allowedTypes` beyond the separate type check.

`"HALF_DAY_MULTI_DAY"` does not stop the other checks. A half-day request is still subject to the notice period if it is annual or unpaid, to the payroll lock, and to every other rule, exactly as a full-day request on the same dates would be. Whether a half day counts as half a day of allowance is decided by the balance service, not here.

In the web portal the half-day checkbox is disabled when the start and end dates differ, so this error appears mostly through the bulk import, where the half-day column is sometimes filled in for every row of a spreadsheet by mistake, and through the mobile app, where an employee can tick the box and then change the end date. The mobile app shows the error next to the checkbox rather than next to the dates, so the message should say that half days must start and end on the same date.
