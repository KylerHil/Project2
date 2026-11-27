## Performance

The largest home has about 110 workers and around 2,400 shifts in a four-week roster. Managers of groups of homes look at up to six homes at once, so `existingShifts` can hold over 10,000 shifts, of which only a few dozen belong to the worker being checked.

The roster board calls the function continuously while a shift is being dragged, which can mean dozens of calls per second for a single manager. The gap filler, when asked to fill the open shifts of a whole roster, may call it a few hundred thousand times in a single run: for each open shift, it checks every worker who holds the required role.

A single pass over `existingShifts` to pick out the worker's active shifts, followed by simple loops over that much smaller list and over the worker's unavailability periods, is fast enough for all of these uses. Do not sort the shifts, build interval trees or other indexes, or precompute weekly totals; those approaches add complexity without a measurable benefit at this scale, and the inputs change too often for precomputed data to stay valid.

Avoid work that grows with the length of shifts rather than with the number of shifts. For example, do not build an array with an entry per minute or per hour of the roster to detect overlaps; plain comparisons of start and end times are both faster and easier to check.

Memory use should be proportional to the number of the worker's active shifts at most. The result itself is tiny.

The function runs on the server and, for the roster board's live colouring, in the browser as well, so it must not depend on any Node.js or browser-specific API. Since it only needs integer arithmetic, array methods and string comparison, this restriction costs nothing in practice. The package has no dependencies, and this function must not introduce one.
