## Observability

The gateway records metrics and traces for every request, and response adaptation has its own span in each trace. That span records the time spent in `toCamelPayload`, the size of the payload in bytes before conversion, and whether the conversion succeeded or threw. It does not record any keys or values, apart from the colliding key when a collision occurs, which is taken from the error message.

`toCamelPayload` itself does not emit metrics, traces or logs. The span is opened and closed by the pipeline step that calls it, so the function stays free of any dependency on the observability libraries. This also keeps the function usable in the contract tests and the type generator, which run without the gateway's observability setup.

The on-call dashboard has a panel for response adaptation failures per endpoint. In normal operation it is empty. A non-zero value almost always means that the booking system has started returning two spellings of the same field, which is the situation the collision check exists for. The runbook for that alert tells the on-call engineer to find the colliding key in the error report, check the booking system's change log for a migration involving that field, and contact the booking-system team.

There is a second panel showing the ninety-ninth percentile of adaptation time per endpoint, which is used to spot payloads that have grown unexpectedly large. The timetable search endpoint dominates that panel. Its adaptation time is well within the performance budget, and a sudden increase usually points to a booking-system change that added a large nested structure to each result.

Because payloads contain personal data, the debugging view mentioned elsewhere is available only to the support team, it is audited, and it never stores payloads beyond the lifetime of a support session. Engineers investigating a conversion problem locally should reproduce it with an invented payload of the same shape rather than with a copy of a production payload.
