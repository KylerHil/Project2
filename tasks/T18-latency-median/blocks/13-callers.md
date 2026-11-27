## Callers

Three consumers call `latencyReport` in production, and a few more use it in tooling.

The **metrics scheduler** runs every five minutes. It asks the collector for all samples of the window that just closed, calls `latencyReport` once per environment (production, staging and the partner sandbox), and stores each report in the metrics database together with the window start time and the environment name. The stored reports are the source for everything else, so the scheduler is the most important caller.

The **latency dashboard** reads stored reports for its overview page. For ad-hoc questions, such as "how slow was the tracking API between two and four this afternoon", it loads the raw samples for the requested window and calls `latencyReport` directly in its backend. Both paths must give identical numbers for the same window, which is one of the reasons the function must be deterministic.

The **paging rules** evaluate the latest stored production report against per-endpoint thresholds. A rule fires when an endpoint's `medianMs` stays above its threshold for three consecutive windows, or when its `maxMs` exceeds the hard ceiling in any single window. Endpoints with a low `count` are ignored by most rules to avoid paging on a single unlucky request.

The **weekly review** script loads a week of stored reports, but it does not merge rows itself. Instead it re-runs `latencyReport` on the full week of raw samples for each endpoint group it cares about, because summary statistics such as the median cannot be combined correctly from per-window summaries.

Developer tooling includes a command-line helper, `tollbooth-latency`, that reads an exported access-log file and prints the report as a table. It calls the same function and is used mostly when investigating incidents from saved logs. None of these callers pass options or expect extra fields, so the function signature has stayed the same since the first version. All callers run in the same Node.js version.
