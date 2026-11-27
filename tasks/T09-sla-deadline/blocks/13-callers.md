## Callers

Four parts of Deskwise call `slaDeadline`, and they all rely on getting identical results for identical input.

The **queue dashboard** shows each open ticket with a coloured countdown to its deadline. It loads the open tickets for a desk together with that desk's calendar, calls the function once per ticket, and sorts the queue by the returned deadline so that the most pressing tickets appear at the top. The countdown itself, which turns amber at one business hour remaining and red at fifteen minutes, is computed in the front end from the returned deadline.

The **breach notifier** is a background job that runs every five minutes. For each open ticket without a first response, it computes the deadline and sends a message to the team lead's channel when the deadline is less than one business hour away. It stores which reminders it has already sent so it does not repeat them; that bookkeeping is not part of this function.

The **monthly SLA report** is generated on the first day of every month for the previous month. It recomputes the deadline of every ticket opened in the month, compares it with the time of the first response, and lists breaches per desk, per plan and per priority. The report is shared with account managers and occasionally with customers, so its numbers must match what the portal showed when the ticket was open.

The **customer portal** shows customers their own open tickets with the promised response time. It formats the deadline as a weekday and a time of day, for example "Tuesday, 3 March, 14:00". Because customers read these values directly, any inconsistency between the portal and the report is visible to them and erodes trust in the product. That is the main reason this calculation lives in a single shared function instead of being reimplemented by each caller.
