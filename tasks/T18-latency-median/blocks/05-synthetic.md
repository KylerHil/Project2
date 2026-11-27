## Synthetic probe traffic

The uptime prober sends a small request to a fixed list of endpoints every few seconds from inside the data centre. It exists to detect outages quickly, not to measure the experience of real customers. Its requests skip the public internet, hit warm caches, and often use special lightweight query parameters, so their durations are much lower and much more uniform than those of real traffic.

Every sample with `synthetic` set to `true` is excluded from the report. Such samples do not count towards `count`, and their durations do not influence `minMs`, `maxMs` or `medianMs`. This applies regardless of the sample's status code or duration, and regardless of whether the endpoint also has real traffic in the batch. Probe samples are treated as if they were not in the input at all.

Excluding the prober matters most for quiet endpoints. A partner endpoint that receives a handful of real requests per window might receive dozens of probe requests in the same window. Before the exclusion was introduced, such endpoints looked healthy on the dashboard even when partners were complaining about slow responses, because the fast probe durations dominated the statistics.

The prober also calls a few endpoints that receive no real traffic at all, such as `GET /health` and `GET /v2/ping`. Because all of their samples are synthetic, those endpoints normally have no included samples and do not appear in the report. This is intended: their availability is tracked by the uptime system, which reads probe results directly from its own store rather than from this package.

The `synthetic` flag is set by the gateway based on a signed header that only the prober can produce, so callers can trust it. `latencyReport` must not try to detect probe traffic in any other way, for example by recognising particular routes, user agents or very small durations. Samples from real clients are never marked synthetic, even when they come from internal services or from automated partner integrations; those are genuine traffic and are included like any other request.
