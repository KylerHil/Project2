## Change history

- **v1.0** (2021): recurring invoices launched with monthly schedules on a chosen day of month, without an interval. Occurrences were computed by adding 30 days to the previous one, which drifted through the month and confused everyone.
- **v1.1**: occurrences computed per calendar month instead of by adding days.
- **v1.2**: `intervalMonths` added for quarterly and half-yearly contracts, after requests from accountants and landscaping firms.
- **v1.3**: end dates added for fixed-term contracts, inclusive of the end date itself.
- **v2.0** (2023): expansion moved out of the invoicing job into the `schedules` package and shared with the schedule editor's preview and the new cash-flow forecast. Several differences between the old preview code and the invoicing job came to light and were resolved in favour of the job's behaviour.
- **v2.1**: skip dates added so that businesses could pause a schedule for individual months without ending it.
- **v2.2**: parameter validation tightened. Fractional and negative values from the public API used to be truncated silently; they now raise a `RangeError` with a message naming the parameter.
- **v2.3**: a horizon of 1,200 candidate months introduced after a public API client requested a count of ten million and held a worker busy for several minutes.
- **v2.4** (2025): date handling rewritten to use month indexes and UTC-only helpers after a server moved to a different time zone and skip dates briefly stopped matching. A module-level cache of results per rule was removed at the same time.
- **v2.5**: current version. Documentation rewritten as a set of separate rules, and the tests reorganized to follow the documentation.
