## Purity

`expandMonthly` is a pure function. It must not modify the rule object, its `skipDates` array, or anything else reachable from its arguments. Rules are loaded from the database and cached in memory by the nightly invoicing job, which expands every active schedule several times during a run, and the schedule editor keeps the rule being edited in its state store, so any accidental write would leak into later calls.

The function has no side effects. It does not log, write files, call the network, read environment variables, or read the current date or time. Everything it needs is in its arguments. In particular, it never decides what "today" is; callers that care about today filter the result themselves using a date they supply.

Calling the function twice with the same arguments must give equal results. This is relied on by the nightly job, which expands a schedule once to decide whether to issue an invoice today and again, later in the same run, to record the next invoice date on the customer's account. If the two expansions disagreed, customers could be told about an invoice date that never comes.

The function must not keep state between calls: no memoized results per rule, no module-level cache of parsed skip dates. A cache of that kind was added once to speed up the forecast and was removed after it returned stale results when a business owner added a skip date. If caching is ever needed, it belongs in the caller, which knows when a rule changes.

Do not clone or deep-copy the inputs defensively; reading them is enough. Tests pass frozen rules and frozen skip date arrays to make sure nothing is written. Building a local `Set` from the skip dates is fine, because it is created and discarded within the call.

Only `expandMonthly` and the declared types are exported from the module. Helpers stay private and should be pure as well.
