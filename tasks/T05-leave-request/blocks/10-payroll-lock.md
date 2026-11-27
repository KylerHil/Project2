## Payroll lock

Payroll for each month is calculated a few days before the end of the month and sent to the bank. After that point, changing absences in the period would make the payslips wrong, so Time Away refuses new requests that touch a locked period. Corrections in locked periods are made by the payroll team in the payroll system directly, with an adjustment on the next payslip.

`policy.payrollLockedThrough` is the last date of the most recent locked period, such as `"2026-02-27"`, or `null` when nothing has been locked yet. If it is not `null` and the request's `startDate` is on or before that date, the function reports an error with code `"PERIOD_LOCKED"`. A request starting the day after the lock date is accepted by this rule even if the lock date is tomorrow, because the period after the lock is still open.

The rule looks only at `startDate`. A request that starts after the lock date is never affected, and one that starts on or before it is always rejected, whatever its end date. This keeps the message simple for employees, who are told that the start date falls in a period that has already been paid.

The lock applies to every leave type, including sick leave. Backdated sick leave that falls into a locked period has to be reported to the payroll team instead, and the error message should say so, for example `"this period has already been paid; please contact payroll"`.

The lock date is the same for every employee on a given payroll calendar, but contracts paid weekly and contracts paid monthly have different calendars, which is why the value lives on the policy rather than being a global setting. The caller resolves the right value; the function only compares dates.

`"PERIOD_LOCKED"` does not stop the other checks. Backdated annual leave commonly gets both `"PERIOD_LOCKED"` and `"INSUFFICIENT_NOTICE"`.
