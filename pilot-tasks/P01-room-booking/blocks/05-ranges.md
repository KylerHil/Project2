## Appointment ranges

An appointment occupies its room from `start` until `end`. The `start` value is the first minute of the appointment and the `end` value is the minute at which it finishes, so an appointment from `600` to `660` lasts exactly sixty minutes. Durations in practice range from ten minutes for a quick check-up to a full working day for training sessions, but `canBook` must not impose any minimum or maximum duration of its own.

A valid appointment has `end` strictly greater than `start`. If the candidate's `end` is less than or equal to its `start`, `canBook` must return `false` without checking anything else. This rule protects the database from zero-length and reversed records, which the old system occasionally produced when a user typed the end time before the start time and the form swapped the fields. A zero-length candidate is refused even when the list of existing appointments is empty and even when the room is otherwise completely free.

The validity rule applies only to the candidate. Existing appointments are assumed to be valid because they passed through `canBook` when they were saved; the consistency report cleans up any that were inserted by hand. `canBook` should not try to repair or skip suspicious existing records. It simply evaluates them with the same logic it uses for any other existing appointment.

Ranges are never open-ended. Every appointment has both a start and an end, and there are no "until further notice" bookings in Roomly; long-term allocations such as a room permanently assigned to a physiotherapist are handled outside the booking system entirely. Ranges also never wrap: an appointment that crosses midnight is simply a range whose `end` is a larger integer than its `start`, as described in the section on time.

When documenting examples in tickets or tests, the team writes ranges as `600-660` for brevity. This shorthand always means `start: 600, end: 660` and never implies anything beyond those two fields.
