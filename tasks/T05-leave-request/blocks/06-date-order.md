## Start and end order

A leave request describes one continuous absence, so its `endDate` may not be earlier than its `startDate`. A request whose `endDate` equals its `startDate` is perfectly normal: it is a one-day absence, and most sick leave is entered that way.

If `endDate` is earlier than `startDate`, the function returns a list containing exactly one error with code `"END_BEFORE_START"` and checks nothing else. The reasoning is the same as for invalid dates: once the range is backwards, rules about notice, payroll periods, the leave year and half days produce misleading messages, and the employee only needs to fix the dates. This check happens after the invalid-date check, so a request whose dates are both invalid and backwards is reported only as `"INVALID_DATE"`.

The comparison is a plain comparison of calendar dates. Weekends, public holidays and the employee's working pattern play no part in it. A request from a Saturday to the following Sunday is a valid range as far as this rule is concerned, even though an employee who never works weekends would not normally ask for it; the rota planner deals with such requests later by ignoring days on which the employee was not scheduled.

The web portal uses a date picker that prevents backwards ranges, so in practice this error comes from the mobile app and from the bulk import, where a spreadsheet column for end date is sometimes filled in with the return-to-work date of an earlier absence. The import job shows `"END_BEFORE_START"` next to the offending row so that the practice manager can correct it.

There is no rule against requests that start in the past. Backdated sick leave in particular is common, because employees often record an illness after returning to work. Whether a past start is acceptable depends on the leave type and the payroll lock, which have their own rules.
