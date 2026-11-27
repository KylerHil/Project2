## Collector pipeline

Samples reach `latencyReport` through the collector, a separate service that tails the gateway's access logs on every edge site and forwards parsed records to a central buffer. Understanding where the data comes from helps explain the exclusion rules, but the collector itself is out of scope for this package.

Each gateway instance writes one log line per request when the request finishes. The line contains the method, the matched route template, the status sent to the client, two monotonic timestamps, a flag derived from the prober's signed header, and a large amount of other information that latency reporting does not use, such as the client address, the upstream instance and the response size. The collector keeps only the fields that form a `Sample`, computes `durationMs` from the two timestamps, and drops everything else to keep the buffer small.

The collector assigns each sample to a five-minute window based on the completion time of the request. Requests that run across a window boundary belong to the window in which they finished. Late-arriving log lines, for example from an edge site that briefly lost its connection, are added to the correct window as long as they arrive within fifteen minutes; after that they are discarded and counted in the collector's own metrics.

Because the collector cannot always tell whether a malformed line is truly broken, it forwards some questionable values unchanged and leaves the decision to the consumers. This is the reason `latencyReport` has rules for aborted requests and invalid durations instead of relying on the collector to remove them. Changing that split of responsibility has been discussed several times, but the collector is shared with the billing and auditing pipelines, which want to see every request.

The collector never reorders, merges or de-duplicates samples, and it never adds samples of its own. What `latencyReport` receives is exactly what the gateways logged for the window.
