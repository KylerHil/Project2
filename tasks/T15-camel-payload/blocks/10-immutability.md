## Immutability and sharing

`toCamelPayload` must never modify its input. No property may be added to, removed from or changed in any object or array of the input payload, at any depth. The gateway keeps the parsed booking-system response unchanged for its audit log, which records exactly what the booking system returned, and that log must not be affected by the conversion.

Every plain object and every array that the function converts is represented in the result by a new object or a new array. The result therefore shares no plain objects or arrays with the input, except where this specification says explicitly that a value is copied or passed through unchanged. The response cache stores the result and may later attach cache metadata to it, which must not leak into the audit copy.

Values that are passed through, such as `Date` instances and other objects that are not plain objects, are the same references in the input and in the result, as described in the rules for such objects. Primitives are, of course, simply copied.

The function must not freeze, seal or otherwise change the extensibility of any object it returns or receives. Callers add properties to the result in some code paths, such as an `_etag` field added by the cache layer.

The function is pure in the usual sense as well. It does not read or write any global state, it does not log, it does not read the clock or the environment, and two calls with structurally equal payloads return structurally equal results. It does not keep a cache of converted keys between calls. A cache was proposed for performance and rejected, because the set of keys is unbounded in principle and the conversion of a single key is cheap.

Tests check immutability by deeply freezing the input before every call. Any write to a frozen object throws in strict-mode code, so an implementation that modifies its input fails immediately.
