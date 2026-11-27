## Operations and rollout

Changes to `tollbooth-metrics` are released together with the metrics scheduler, which is deployed several times a week by the platform team. Because the stored reports are used for service-level reviews and for paging, any change that alters the numbers in a report is treated as a behaviour change, even if it fixes a bug. Such changes are announced in the platform channel a week in advance, with an example of an affected endpoint before and after the change.

New versions are rolled out in shadow mode first. For one day the scheduler runs both the old and the new implementation on every window, stores only the old result, and writes a comparison of the two reports to a separate table. The platform team reviews the differences, looking in particular for endpoints whose `medianMs` or `maxMs` changed, before switching the stored report to the new implementation.

If a bad release slips through, the scheduler can be pinned to the previous version of the package with a configuration flag, and the affected windows are recomputed from the raw samples, which are retained for thirty days. Because `latencyReport` is pure and deterministic, recomputing a window always yields the same report as the original run would have produced with the same code.

The on-call runbook for latency pages starts from the report: the engineer opens the dashboard row for the paged endpoint, checks `count` to see whether traffic is unusually low, and then compares `medianMs` and `maxMs` with the previous day. A typical cause of a page is a slow dependency of one service, which shows up as a jump in the median of every endpoint served by that service at the same time.

The package exposes no configuration of its own. Thresholds, window sizes and environment names belong to the scheduler and to the paging rules, and must not be added to this function as parameters or constants. Release notes for each version list every behaviour change in plain language.
