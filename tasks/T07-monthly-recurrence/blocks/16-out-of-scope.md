## Out of scope

Several adjustments that business owners sometimes ask about are deliberately not made by `expandMonthly`.

Weekends and public holidays are not avoided. An occurrence that falls on a Saturday is returned as that Saturday. Invoices in Hollis are sent by email, which works on any day, and businesses that want to avoid weekend invoices adjust the dates themselves through skip dates and one-off invoices. Shifting dates to business days was discussed and rejected, because different businesses would want different rules and the forecast would become harder to explain.

Time of day is not modelled. Invoices are issued on a date, and the nightly job decides when during that date they are actually sent, based on the business's region.

Payment terms are not considered. The function produces the date on which an invoice is issued, not the date on which payment is due; due dates are computed from the issue date by the invoicing service using the business's payment terms.

Proration is not done here. When a contract starts in the middle of a period, some businesses charge a partial amount on the first invoice. That calculation depends on amounts, not dates, and lives in the invoicing service.

Rules other than a fixed day of month are not supported by this function. Patterns such as "the second Tuesday of each month" or "the last business day of each quarter" are planned as separate schedule types with their own functions, if at all. Combining several days of month in one rule, such as the 1st and the 15th, is not supported either; business owners create two schedules instead.

Cancelled and paused schedules are filtered out by the callers before the function is called. A rule passed to `expandMonthly` is always expanded as if it were active, regardless of its status in the database.
