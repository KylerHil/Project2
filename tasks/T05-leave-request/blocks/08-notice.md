## Notice period

Planned absences have to be requested in advance so that practices can arrange cover. The required notice is `policy.minNoticeDays`, a whole number of days that is zero or more. Reception staff usually have 14, clinical staff 28, and head office 7, but the function only ever reads the value from the policy.

The notice period applies only to requests of type `annual` and `unpaid`. Requests of type `sick` and `parental` are never checked for notice, whatever their dates.

For an annual or unpaid request, the notice given is the number of days from `submittedOn` to `startDate`, computed by subtracting the day number of `submittedOn` from the day number of `startDate`. A request submitted on 2026-03-01 for leave starting 2026-03-08 has given 7 days of notice; one submitted on the same day as the start has given 0 days; one submitted after the start date has given a negative number of days. If the notice given is smaller than `minNoticeDays`, the function reports an error with code `"INSUFFICIENT_NOTICE"`. A request that gives exactly the required notice is accepted.

When `minNoticeDays` is 0, any annual or unpaid request that does not start before its submission date passes this rule, and a request that starts before its submission date still fails it, because backdating planned leave is never allowed through Time Away. Managers who agree to backdate a day of annual leave enter it through head office.

Only the start of the absence matters for notice. The end date plays no part, and weekends and public holidays are not skipped when counting: notice is measured in calendar days, so that employees can work it out with an ordinary calendar.

`"INSUFFICIENT_NOTICE"` does not stop other checks. A request can fail notice and the payroll lock together, which is typical for backdated annual leave.
