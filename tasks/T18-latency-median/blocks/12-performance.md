## Performance

The busiest five-minute window of the year, the morning of the annual peak-season cut-off, produced about 1.8 million samples across roughly 600 endpoints. A normal weekday window contains between 50,000 and 200,000 samples. The scheduler calls `latencyReport` once per window per environment, and the dashboard occasionally calls it for longer ad-hoc windows covering a few hours, which can contain several million samples.

Within those sizes, a straightforward implementation is fast enough. Grouping the samples by endpoint key in a single pass with a `Map`, then sorting the durations of each endpoint once, keeps the total work at roughly `n log n` for `n` samples, which completes well within a second even for the largest windows. There is no need for streaming algorithms, approximate quantile sketches, or selection algorithms such as quickselect, and the platform team prefers the simpler code.

Approximate methods are not acceptable in any case, because the dashboard compares this package's numbers with the service-level targets exactly, and an approximation of the median could flip an endpoint between passing and failing. All statistics must be computed exactly from the included durations.

Avoid patterns that are quadratic in the number of samples, such as filtering the whole input once per endpoint, or building arrays with repeated spreading inside a loop. With 600 endpoints and a few million samples, those patterns turn a sub-second call into one that blocks the scheduler for minutes. Allocating one array of durations per endpoint is fine.

Memory is not a concern at these sizes. The collector already holds the whole batch in memory before calling the function, so copying the durations into per-endpoint arrays at most doubles the footprint for a short time. Do not introduce worker threads, caching between calls, or any global state in the name of performance. Readability is valued over micro-optimisation here.
