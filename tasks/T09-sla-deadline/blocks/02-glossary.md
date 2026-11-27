## Glossary

- **Ticket**: one support request from a customer. A ticket has a priority, belongs to a customer with a support plan, and records the date and minute at which it was opened.
- **Desk**: a support team that owns a queue of tickets. Deskwise currently runs three desks, one per region. Each desk has its own calendar, identified by a short string such as `"emea-1"`.
- **Opening time**: the calendar date and minute of the day at which the ticket was created, as recorded by the intake service. It is always expressed in the desk's local wall-clock time.
- **Business day**: a day on which the desk is staffed and the SLA clock runs.
- **Business hours**: the part of a business day during which the SLA clock runs, from 09:00 up to 17:00 desk-local time.
- **SLA minutes**: minutes that count toward a ticket's response budget. Only minutes inside business hours on a business day are SLA minutes; every other minute is ignored by the clock.
- **Response budget**: the number of SLA minutes a ticket may wait for its first response. It depends on the ticket's priority and the customer's plan.
- **Clock start**: the first SLA minute that counts for a ticket. It is not always the opening time; for example, a ticket opened at night starts counting the next morning.
- **Deadline**: the date and minute at which the response budget is used up. A first response at or before the deadline meets the SLA; a later response is a breach.
- **Breach**: a ticket whose first response happened after its deadline, or which still has no response once the deadline has passed.
- **First response**: the first public reply written by an engineer. Automatic acknowledgements sent by the intake service do not count as a response and do not stop the clock. Deciding when the first response happened is not part of this function.
