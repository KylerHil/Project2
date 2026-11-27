## Where the function is called

The gateway processes each client request in a fixed pipeline: authentication, rate limiting, request adaptation, forwarding to the booking system, response adaptation, caching and serialization. `toCamelPayload` is the main step of response adaptation.

When the booking system responds with a success status, the gateway parses the body with `JSON.parse`, stores the parsed value in the audit log, and calls `toCamelPayload` on it. The result is then passed to the caching layer and finally serialized with `JSON.stringify` and sent to the client. For error statuses, the gateway does not call this function; booking-system error bodies are replaced by the gateway's own error format, which is already camelCase.

The hand-written endpoints mentioned in the rules for objects that are not plain objects build their payload in TypeScript and call `toCamelPayload` on it before the caching layer, exactly as for forwarded responses. Their payloads are usually built from the results of several booking-system calls, which is why they sometimes contain snake_case keys from one response mixed with camelCase keys that the gateway authors wrote themselves. The conversion rules handle that mixture without special cases, because keys that are already camelCase are unchanged.

The function is also used by two tools outside the pipeline. The contract test suite, which runs nightly against the booking system's staging environment, converts sample responses and compares the key names with the generated client types. The client type generator itself uses the conversion of single keys indirectly, by converting a sample payload for each endpoint, so that the generated property names are guaranteed to match what the gateway produces at runtime.

There is no option to disable the conversion for a particular endpoint, and there is no configuration of the conversion rules. Every endpoint gets exactly the behaviour specified here.
