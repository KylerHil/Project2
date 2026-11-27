## Performance expectations

The gateway handles a few hundred requests per second at peak, and every successful response passes through `toCamelPayload`. Typical payloads are small, from a few hundred bytes to a few kilobytes. The largest regular payload is the timetable search response, which can contain several thousand objects for a busy route on a busy day and is around two megabytes of JSON.

The function must run in time linear in the size of the payload: one visit to each value and one conversion of each key. Converting a key is a single pass over its characters. A small helper that walks the key once, building the converted key in a string or an array of characters, is sufficient. Regular expressions are also acceptable, as long as they do not backtrack heavily; a pattern that matches an underscore followed by one character class is fine.

The function should not serialize and re-parse the payload to make copies, and it should not make a deep copy first and then rename keys in place on the copy. Both approaches double the memory used for large payloads, and the second one also makes the rules for values that are passed through harder to follow. Building each new object and array directly from the input, in one recursive walk, is the expected approach.

Recursion depth equals the nesting depth of the payload. Booking-system payloads are never nested more than a dozen levels deep, so a recursive implementation cannot overflow the stack, and an explicit stack is not needed.

The gateway measures the time spent in response adaptation and reports it as a metric. The current budget for `toCamelPayload` on the two-megabyte timetable payload is fifty milliseconds on the production instances, and the straightforward implementation described here takes well under half of that. There is no need for micro-optimisations beyond avoiding the patterns described above. Profiling of the earlier package-based implementation showed most of its time going to building regular expressions afresh for every key, which the hand-written version avoids entirely.
