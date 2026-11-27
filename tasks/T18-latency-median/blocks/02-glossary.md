## Glossary

- **Sample**: one timing record emitted by the gateway for one completed (or abandoned) request. A sample is the unit of input to `latencyReport`.
- **Method**: the HTTP method of the request, such as `GET` or `POST`, as reported by the client.
- **Route**: the route template that the gateway matched, for example `/v2/shipments/:id/events`. Concrete ids are already replaced by placeholders, so all requests for different shipments share one route.
- **Endpoint**: the combination of a method and a route. Statistics are always reported per endpoint, never per route alone, because a `GET` and a `POST` on the same route usually do very different work.
- **Duration**: the time in milliseconds between the gateway receiving the first byte of the request and sending the last byte of the response.
- **Synthetic sample**: a sample produced by the uptime prober rather than by a real client. The prober calls a fixed set of endpoints every few seconds from inside the data centre.
- **Aborted request**: a request where the client disconnected, or the gateway gave up, before any response status was sent.
- **Included sample**: a sample that survives every exclusion rule and therefore contributes to the statistics of its endpoint.
- **Report**: the array of `EndpointStats` rows returned by `latencyReport` for one batch.
- **Batch**: the set of samples passed in one call, usually all samples for one five-minute window, though callers may pass any window they like.

Terms such as "slow", "p95" or "error rate" appear on the dashboard and in team conversations, but they are not computed by `latencyReport`. The dashboard derives the error rate from a different counter, and percentile figures other than the median are produced by a separate histogram service. Readers of this specification should not assume any of those concepts apply here unless they are described explicitly. In particular, the word "latency" in this package always means the duration defined above and nothing else.
