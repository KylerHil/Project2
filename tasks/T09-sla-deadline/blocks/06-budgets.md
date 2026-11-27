## Response budgets

The response budget is the number of SLA minutes a ticket may wait for its first response. It depends on two inputs: the ticket's priority and the customer's support plan. The table below is the complete list; there are no other plans, priorities or exceptions in the current contract template.

| Priority | Standard plan | Premium plan |
| --- | --- | --- |
| urgent | 240 | 120 |
| high | 480 | 240 |
| normal | 1440 | 960 |
| low | 2400 | 1440 |

All budgets are given in SLA minutes, not wall-clock minutes. For example, a standard-plan ticket with normal priority has 1440 SLA minutes, which is three full business days of 480 minutes each. A premium-plan urgent ticket has 120 SLA minutes, which is two business hours.

The budgets were agreed with the sales team and are printed in customer contracts, so they must match the table exactly. They should be stored in a single lookup object keyed by plan and priority rather than spread across conditionals, so that a future contract change only needs to edit one place. The table is the same for every desk.

Note that the budget is a count of minutes still to be consumed after the clock starts. The deadline is the point at which the last of those minutes has been used, not the start of the last minute. For example, if the clock starts at 09:00 on a business day and the budget is 120 minutes, the deadline is 11:00 (minute 660) on that same day, and a response written at exactly 11:00 still meets the SLA.

Budgets never depend on how busy the queue is, on the channel through which the ticket arrived, or on how many tickets the same customer has open. Those factors are visible in the dashboard and influence how the team lead assigns work, but they do not change the promise made in the contract, and they are not inputs to this function.
