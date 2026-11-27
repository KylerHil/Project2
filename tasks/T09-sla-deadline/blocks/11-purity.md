## Purity and determinism

`slaDeadline` is a pure function. Its result depends only on its two arguments, and calling it twice with equal arguments must return equal deadlines. It must not read the current date or time, use random numbers, read environment variables, write logs, or access files, the network or the database. Anything the function needs is passed in.

The function must not modify its arguments. The ticket object, the calendar object and any arrays inside them belong to the caller and are often shared: the dashboard passes the same calendar object for every ticket on the screen, and the report service keeps calendars in a cache that lives for the whole report run. Sorting an input array in place, normalising a field, or adding helper fields to the ticket would corrupt that shared state, and could change the results of later calls in ways that are very hard to debug. If the implementation wants a modified copy of any input, it must build a new one.

Tests freeze the inputs with `Object.freeze` before calling the function, so any attempt to write to them fails loudly in strict mode. Implementations that only read their arguments are unaffected by the freezing.

The function must also not keep state between calls. Module-level caches, memoised lookup tables built from a previous call's calendar, or counters that persist from one call to the next are not allowed. Constant data that never changes, such as the table of response budgets or the business hours constants, may of course live at module level, as long as it is never modified at run time.

Purity matters here for practical reasons as well as for style. The monthly report recomputes the deadline of every ticket in the month, sometimes in parallel worker threads, and its results must be identical to the values shown in the portal at the time. Any hidden dependency on the clock, on the machine or on call order would make the report impossible to audit.
