## Change history

- **v1.0**: first version of `latencyReport`, extracted from the dashboard backend. Grouped samples by route only and reported the count, mean and maximum duration.
- **v1.1**: grouping changed from route to endpoint (method plus route) after the shipments team pointed out that listing and creating shipments were reported as a single, misleadingly slow route.
- **v1.2**: synthetic probe samples excluded. Quiet partner endpoints had looked healthy while partners reported slow responses, because probe traffic dominated their statistics.
- **v1.3**: mean replaced by median as the headline figure, and minimum duration added. Service-level objectives were rewritten in terms of the median at the same time.
- **v1.4**: samples with status `0` excluded after a mobile network incident produced thirty-second maximums on every endpoint used by the driver app. Error statuses such as `503` deliberately kept.
- **v1.5**: method names upper-cased and trailing slashes removed from routes, so that rows for the same endpoint are no longer split across the report.
- **v1.6**: negative and non-finite durations excluded after a gateway hot reload wrote negative durations into one window.
- **v1.7**: rows sorted by count descending and then by endpoint key, replacing the previous insertion order, so that the dashboard and paging rules see the busiest endpoints first and reports can be diffed reliably.
- **v1.8**: purity guarantees tightened after the dashboard backend found its cached batches reordered by an in-place sort; the function now works only on copies.

Each entry corresponds to a behaviour change announced in advance to every consumer of the package (the scheduler, the dashboard, the paging rules and the weekly review), and each was rolled out in shadow mode. Older scripts in the repository history may still implement the behaviour of earlier versions and should not be used as a reference. Version 1.8 is the current release.
