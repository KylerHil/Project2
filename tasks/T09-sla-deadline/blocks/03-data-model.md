## Ticket data model

A `Ticket` passed to `slaDeadline` has these fields:

- `id`: the ticket id, a string such as `"DW-48213"`. It is unique across all desks. The function does not interpret it and does not use it in the calculation; it exists so that callers can pass stored ticket records directly without building a separate object.
- `priority`: one of `"urgent"`, `"high"`, `"normal"` or `"low"`. The priority is chosen by the engineer who triages the ticket, or set automatically by keyword rules in the intake service. A priority change creates a new SLA calculation, which simply means calling the function again with the updated ticket.
- `plan`: the support plan of the customer who opened the ticket, either `"standard"` or `"premium"`. The plan comes from the customer's contract at the moment the ticket was opened. Later contract changes do not affect tickets that already exist.
- `openedDate`: the calendar date on which the ticket was opened, as a `"YYYY-MM-DD"` string.
- `openedMinute`: the minute of the day at which the ticket was opened, as an integer from 0 to 1439, where 0 is midnight, 540 is 09:00, and 1439 is 23:59.

All fields are always present. The intake service fills them in before the ticket is stored, so the function never receives a ticket with a missing field. It may still receive values that are out of range, because some tickets are created by a bulk import tool with less careful validation; how to handle those is covered by the error handling rules.

The `Deadline` returned by the function uses the same representation as the opening time: `date` is a `"YYYY-MM-DD"` string and `minute` is an integer minute of that day. Using the same shape on both sides makes it easy for callers to compare an opening time, a response time and a deadline without converting between formats, and it is the format the database stores.
