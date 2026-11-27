## Holiday list

The `holidays` list contains the dates on which the warehouse and the carriers are closed. It typically holds the national public holidays, the two days between Christmas and New Year on which the warehouse closes for stocktaking, and any one-off closures announced by operations, such as the day of a planned power outage in 2025.

The list is maintained by hand in the shop's settings, and the function must cope with how such lists look in practice:

- it is not sorted, and new dates are usually appended at the end;
- it may contain the same date more than once;
- it may contain dates that fall on a Saturday or Sunday, because some public holidays are recorded on their calendar date and observed on a different day; a weekend date in the list has no extra effect, since weekends are never business days anyway;
- it may contain dates from previous years that nobody removed, which are simply never reached;
- it may be empty, for example in test environments, in which case every weekday is a business day.

Observed holidays are always entered explicitly. When Christmas Day falls on a Saturday, operations enter both the calendar date and the weekday on which the closure is observed. The function never moves holidays itself and never applies any rule such as "a holiday on Sunday is observed on Monday".

A date in the holiday list is closed for every purpose: processing, packing, collection and transit. There is no notion of a holiday that applies only to the warehouse or only to a carrier. Operations asked for that distinction once, for a day when the carriers worked but the warehouse did not, and the decision was to treat such days as full holidays for estimates, since an early estimate is worse than a late one.

Holidays are matched by exact date string. Converting the list into a `Set` once per call is a sensible way to make lookups cheap.
