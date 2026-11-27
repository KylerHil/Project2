## Empty input and error handling

An empty `samples` array is valid input and produces an empty array. This happens regularly: during maintenance windows the gateway is drained and the collector still runs on schedule, and newly created environments receive no traffic for their first few minutes. The dashboard shows an empty table in that case, and the paging rules treat it as "no data" rather than as an incident.

An endpoint whose samples are all excluded does not appear in the report at all. There is no row with a `count` of zero, and no placeholder row with `null` or `NaN` statistics. If every sample in a batch is excluded, for example a batch that contains only synthetic probe traffic, the result is an empty array, exactly as if the input had been empty.

`latencyReport` never throws for input that matches the declared types. Unusual but well-typed values, such as an unknown HTTP method, a status code outside the usual range, a route that consists only of slashes, or a duration that must be excluded, are handled by the rules in this specification rather than by raising an error. Invalid samples are skipped silently; the function does not log them, count them, or report them back to the caller. The collector keeps its own counters for malformed log lines.

Callers are responsible for passing an array of objects with the declared shape. The function does not need to defend against `null` entries, missing fields, or values of the wrong type, and it should not contain runtime type checks for them. Those cases are rejected earlier, when the collector parses log lines.

Returning an array is mandatory even when it is empty. Some older callers check `report.length` directly, so returning `undefined`, `null` or an object keyed by endpoint would break them in production. An empty or all-excluded input should return quickly without allocating anything beyond the empty result array. Error handling is therefore simple: there is none to write.
