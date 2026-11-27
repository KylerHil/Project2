## Glossary

- **Schedule**: the rule that says when a recurring invoice is issued. In code, a monthly schedule is a `MonthlyRule`.
- **Occurrence**: one date produced by a schedule, on which one invoice is issued. The function returns occurrences.
- **Start date**: the first date on which the schedule may produce an occurrence. Usually it is the date the customer's contract begins, or the date the business owner set the schedule up.
- **Day of month**: the day number, from 1 to 31, that the business owner chose for the schedule, for example the 1st for rent-style contracts or the 15th for mid-month billing. It is a single number for the whole schedule.
- **Interval**: how many months apart the occurrences are. An interval of 1 means every month, 3 means quarterly, and 12 means once a year.
- **Candidate month**: a month in which the schedule may produce an occurrence, given its start and its interval.
- **End date**: the last date on which the schedule may produce an occurrence, if the contract has a fixed end. Many schedules have no end date and run until they are cancelled.
- **Skip date**: a specific date on which no invoice should be issued even though the schedule would otherwise produce an occurrence, for example a month in which the customer has paused their contract. Skip dates are entered by the business owner one at a time.
- **Count**: the number of occurrences the caller asks for.
- **Horizon**: the furthest point in the future the function is willing to look, measured in candidate months.
- **Invoice**: the document sent to the customer. Creating, numbering and sending invoices are done elsewhere; this function only produces dates.
- **Business owner**: the Hollis user who sets up schedules. Their own customers never see schedules directly, only the invoices.
