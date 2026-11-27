## Error handling

The function has exactly one failure mode: a key collision within a single object, which throws an `Error` whose message contains the colliding converted key. Every other input is converted successfully.

This includes payloads that look unusual: deeply nested structures, very large arrays, empty objects, empty arrays, empty strings as keys, keys that consist only of underscores, and top-level primitives. An empty object becomes a new empty object, an empty array becomes a new empty array, and a key such as `___` is kept as `___` because none of its underscores is followed by a lower-case letter or a digit.

The function never returns `undefined` for a defined input, never returns a value of a different kind than the input (an object stays an object, an array stays an array, a primitive stays the same primitive), and never wraps the result in an envelope. The gateway adds its own envelope after conversion where needed.

The error thrown for a collision is a plain `Error`. The module does not define custom error classes, because the gateway's error middleware treats all exceptions from response adaptation the same way. Tests check the error with `assert.throws` and a regular expression on the message, so the wording is free as long as the colliding key is included. A message like ``key collision: "bookingRef" produced twice`` is a good model.

The message must not include any values from the payload. Payloads contain personal data such as passenger names, dates of birth and contact details, and error reports are visible to a wider group of engineers than the gateway's production data. Key names are not personal data and may be included freely.

Errors are thrown synchronously. The function is not asynchronous, does not return a promise, and does not accept a callback. Because there is only one failure mode, callers never need to inspect the error beyond reading its message, and the gateway's error middleware does not try to distinguish between different kinds of adaptation failure.
