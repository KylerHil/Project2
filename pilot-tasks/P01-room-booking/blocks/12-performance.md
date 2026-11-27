## Performance

The largest site stores about 40,000 appointments per year, and the endpoint loads roughly the current year plus the next year of data for a site when checking a candidate, so the `existing` list rarely exceeds 100,000 entries. The import job calls `canBook` once per imported record, usually between a few hundred and a few thousand records per night per site. The web form calls the endpoint every time the user changes the room or the time, which in the worst case means a few calls per second from a single busy front desk.

A linear scan per call is acceptable. Measurements on the production hardware show that a straightforward loop over 100,000 appointments completes in well under five milliseconds, which is far below the latency budget of the endpoint and negligible compared with the database query that loads the data. Building an index per call, such as grouping by room, costs more than it saves for a single candidate and is therefore not recommended, although it is not forbidden as long as it is built from the arguments and discarded.

Do not add caching or global state. An earlier attempt cached the per-room lists between calls to speed up the import job; it returned stale results when the import job added newly accepted records to its working list, and it was removed. Any speed-up that the import job needs belongs in the import job itself, which knows when its data changes.

Allocation matters slightly more than raw comparisons because the endpoint runs on small containers. Avoid copying the whole `existing` list, avoid creating intermediate arrays with `filter` followed by `map` when one pass would do, and avoid building strings. None of this is strictly required for correctness, but reviewers will ask for a simpler version if a solution does unnecessary work.

There is no requirement for the function to be asynchronous. It is synchronous by design, and callers depend on that.
