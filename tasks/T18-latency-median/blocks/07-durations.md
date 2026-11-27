## Invalid durations

The gateway computes durations from two monotonic clock readings, so in normal operation every duration is a non-negative finite number of milliseconds. A few abnormal situations can still produce bad values. During a hot reload of the gateway process, a sample may be written with a negative duration because the two readings came from different clock sources. A crash while writing the log line can leave the duration field unparseable, which the collector turns into `NaN`. A very old version of the collector, still running on one edge site, writes `Infinity` when the end time is missing.

Any sample whose `durationMs` is negative, `NaN`, `Infinity` or `-Infinity` is excluded from the report. Like synthetic samples and aborted requests, it does not count towards `count` and does not affect the minimum, maximum or median. The check uses the duration value only; it does not depend on the method, route or status of the sample.

A duration of exactly `0` is valid and included. Cached responses from the gateway's own response cache can complete within the clock resolution, and those really are instantaneous from the client's point of view. Durations do not need to be integers; the gateway reports fractional milliseconds with microsecond precision, and fractional values are normal, valid input.

There is no upper limit on a valid duration. A finite duration of several minutes is unusual, because the gateway's timeout normally ends a request after thirty seconds, but long-polling endpoints and file uploads are configured with longer timeouts and can legitimately report such values. They are included like any other duration.

Exclusion rules are applied independently and in any order: a sample is included only if it is not synthetic, its status is not `0`, and its duration is a finite number greater than or equal to zero. An excluded sample is ignored completely; it does not create an endpoint row on its own. The check is cheap and runs once per sample.
