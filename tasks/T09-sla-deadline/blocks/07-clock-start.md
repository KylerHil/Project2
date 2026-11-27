## When the clock starts

The SLA clock does not always start at the opening time. Customers open tickets at all hours, and the contract only counts business hours, so the function first determines the clock start and then consumes the response budget from there.

The clock start is found as follows:

- If the ticket was opened on a business day before business hours begin (an opening minute below 540), the clock starts at 09:00 on that same day.
- If the ticket was opened on a business day during business hours (an opening minute from 540 up to, but not including, 1020), the clock starts at the opening minute itself. A ticket opened at 13:27 starts counting at 13:27.
- If the ticket was opened on a business day at or after 17:00 (an opening minute of 1020 or more), the clock starts at 09:00 on the next business day.
- If the ticket was opened on a day that is not a business day, such as a Saturday or a Sunday, the clock starts at 09:00 on the next business day, whatever the opening minute was.

The "next business day" is the first later date that is a business day. For a ticket opened on Friday evening, that is normally the following Monday, because Saturday and Sunday are skipped. The function must search forward one date at a time rather than assuming that the next business day is always one or three days away.

Engineers sometimes reply to a ticket before its clock has started, for example when someone works late on a Friday evening. That does not change the deadline calculation; the deadline is still computed from the clock start, and the report simply records the early response as meeting the SLA. The function itself never looks at responses and only computes the deadline from the ticket and the desk calendar.
