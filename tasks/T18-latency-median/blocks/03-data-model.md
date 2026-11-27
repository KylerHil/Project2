## Data model

A `Sample` has five fields. `method` is the HTTP method string exactly as the gateway read it from the request line. `route` is the matched route template string. `durationMs` is a number of milliseconds. `status` is the HTTP status code sent to the client, as a number. `synthetic` is a boolean that is `true` only for samples produced by the uptime prober.

An `EndpointStats` row has five fields. `endpoint` is the endpoint key, built from the method and route as described in the endpoint rules. `count` is the number of included samples for that endpoint. `minMs` and `maxMs` are the smallest and largest included duration. `medianMs` is the median of the included durations. All three duration fields use the same unit as the input, milliseconds.

The collector produces samples from the gateway's access log, so every sample in a batch has all five fields present with the declared types. Strings are never `null` or `undefined`. The method string may arrive in any letter case, because a handful of older partner integrations send lower-case methods and the gateway accepts them. Route strings come from the gateway's route table and are generally clean, but templates registered by different teams are not consistent about trailing slashes.

There is no id field and no timestamp field on a sample. The collector has already chosen the batch window, and the order of samples within a batch carries no meaning. Two samples with identical field values are two separate requests and both count; there is no de-duplication step anywhere in the pipeline, and `latencyReport` must not attempt one.

The returned rows are plain objects with exactly the five fields above. The dashboard serialises them directly to JSON, so extra fields, class instances, getters or `undefined` values would leak into the API response and break the strict schema check in the front end. Field names and their meaning are part of the public contract of the package. The interfaces are shared with the dashboard backend through the package's type declarations.
