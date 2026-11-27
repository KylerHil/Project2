## Change history

- **v1.0**: First version, embedded in the dashboard's front-end code. It counted wall-clock hours from the opening time, ignoring business hours entirely, and was only used for a rough countdown.
- **v1.1**: Added business hours from 09:00 to 17:00 and skipped weekends. The front end and the monthly report each kept their own copy of the logic, and the copies soon drifted apart.
- **v1.2**: Added the premium plan with shorter budgets. Only the report was updated at first, so for a few weeks premium customers saw standard deadlines in the portal, which led to the first wave of complaints about inconsistent numbers.
- **v2.0**: Moved the calculation into this backend module and made all four callers use it. Introduced the date-and-minute representation in desk-local time, replacing millisecond timestamps, after a daylight saving change shifted every deadline by an hour for one desk.
- **v2.1**: Fixed deadlines that ran out exactly at the end of a business day being shown as 09:00 the next morning. Customers read those as late responses, and the portal now shows the closing time instead.
- **v2.2**: Added validation of the opening date and minute with `RangeError`, after the bulk import tool produced tickets with an opening minute of 1440 and the dashboard displayed deadlines on non-existent dates.
- **v2.3**: Added the desk calendar argument so that each desk can be configured independently in the admin console; the calendar's `dates` list is edited there by the operations team.
- **v3.0 (this version)**: Rewrote the module from scratch as a small pure function with a complete specification and a full unit test suite, removing the last remaining copies of the logic from the front end and the report.

Older versions are kept in the repository history for reference, but none of their code should be reused.
