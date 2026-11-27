## Summary statistics

For each endpoint that has at least one included sample, the report contains exactly one row. The statistics in that row are computed from the included samples of that endpoint only; excluded samples and samples belonging to other endpoints never affect it.

- `count` is the number of included samples for the endpoint. It is always a positive integer.
- `minMs` is the smallest included duration.
- `maxMs` is the largest included duration.
- `medianMs` is the median of the included durations of that endpoint.

When an endpoint has a single included sample, that sample's duration is its minimum, maximum and median at the same time. When several samples share the same duration, each of them is counted separately and each takes part in the minimum, maximum and median calculation; repeated values are never collapsed.

The input order of samples has no influence on any statistic. The collector writes samples in the order that log lines arrive from the edge sites, which is close to completion order but not exactly, so durations within a batch are in no useful order. Any calculation that depends on sorted durations must sort them itself, on a copy, as described in the purity rules.

The median was chosen as the headline figure instead of the mean because a few very slow requests, such as a cold start after a deployment, pull the mean far away from what typical customers experience. The service-level objectives agreed with product teams are written in terms of the median and the maximum for this reason, and the weekly review compares those two numbers with the targets.

No other statistic is computed. Means, sums, standard deviations and percentiles other than the median are deliberately left out of `EndpointStats`; the histogram service already provides percentiles from its own data, and adding more fields here would break the strict JSON schema the dashboard uses. Every field in a row describes the same set of included samples.
