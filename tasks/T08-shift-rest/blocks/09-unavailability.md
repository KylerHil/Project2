## Unavailability

Workers record the times when they cannot work in the staff app. A worker may not be assigned to a shift that overlaps any of their unavailability periods. If the candidate overlaps one or more periods in `worker.unavailable`, the result includes the reason `"UNAVAILABLE"`, once.

Overlap is defined in the same way as for shifts: there is at least one minute that is inside both the shift and the period, so `period.start < shift.end && shift.start < period.end`. A period that ends exactly when the shift starts, or starts exactly when it ends, does not make the worker unavailable for that shift. Workers rely on this when they block out, for example, the time until 07:00 for a school run and expect to be offered a shift starting at 07:00.

Unavailability periods are not sorted and may overlap each other, because the staff app adds a new period each time the worker edits their pattern and only tidies the list up overnight. Overlapping or duplicated periods make no difference to the result. The list may be empty, which is common for full-time staff.

Annual leave approved in the HR system appears in the list as unavailability for the whole of each day of leave, so the same rule prevents workers on holiday from being rostered. Sickness is handled differently: when a worker calls in sick, their shifts are cancelled rather than turned into unavailability, and the cancelled shifts no longer count.

Unavailability is only ever checked against the candidate shift. The function does not check whether the worker's other active shifts clash with their unavailability; such clashes arise when a worker adds unavailability after being rostered and are reported to the manager by a separate nightly report.

`"UNAVAILABLE"` does not stop the other rules from being checked.
