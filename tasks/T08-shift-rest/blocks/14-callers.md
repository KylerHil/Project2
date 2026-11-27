## Callers

Three parts of Rosterly call `canAssignShift`.

The **roster board** is the main screen for home managers. It shows the roster as a grid of days and workers, with open shifts in a separate row. When the manager drags a worker onto a shift, or drags the edges of an assigned shift to change its times, the board calls the function with the worker, the shift as it would be after the change, and all shifts it has loaded. It colours the shift green or red, and on release it saves the change only if the server, which calls the function again with the latest roster, agrees. Reasons are shown in a tooltip.

The **gap filler** runs when a manager presses "fill open shifts". For each open shift, it calls the function for every worker who holds the required role, collects the workers for whom the result is positive, and ranks them by a separate scoring function that prefers workers who are under their contracted hours and who have worked at the home recently. It then proposes assignments for the manager to accept. Rejected candidates are listed in a diagnostic report, grouped by reason code, which helps managers understand why a shift could not be filled.

The **swap workflow** handles requests from workers who want to exchange shifts with a colleague through the staff app. When both workers have agreed, the workflow calls the function twice: once for the first worker and the second worker's shift, and once the other way round. The swap is approved automatically only if both results are positive; otherwise it goes to the manager with the reasons.

All three callers pass the full list of shifts they have loaded and rely on the function to pick out the relevant ones. None of them pre-filters by worker, status or week, so the function must apply those filters itself.
