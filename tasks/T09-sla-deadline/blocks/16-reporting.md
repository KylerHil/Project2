## Reporting and audit

The monthly SLA report is the most demanding consumer of this function. Account managers use it in renewal meetings, and some enterprise contracts include service credits that are paid out when the breach rate for a month exceeds an agreed threshold. A wrong deadline can therefore cost real money, either as an unnecessary credit or as a dispute with a customer who has kept their own records.

For this reason, every deadline shown in the report must be reproducible. Given the stored ticket and the desk calendar as it was configured at the time, an auditor must be able to call `slaDeadline` and obtain exactly the deadline printed in the report. The report service stores a snapshot of each desk's calendar alongside the report so that later edits in the admin console do not change historical results.

The report also includes a "time to deadline at opening" column, which shows the total elapsed wall-clock time between the opening time and the deadline. That column is computed by the report service from the returned deadline and is not this function's concern, but it explains why the deadline must be precise to the minute: a deadline that is off by a single day shows up as an obvious outlier in that column and is usually the first thing an auditor notices.

When a customer disputes a breach, the support manager reruns the calculation for the ticket in question using an internal command-line tool that loads the ticket and the calendar snapshot and prints the result. The tool is a thin wrapper around `slaDeadline`. If the printed deadline differs from the one in the report, the report is considered wrong and the dispute is settled in the customer's favour, so there is a strong incentive to keep this function simple, deterministic and thoroughly tested.
