## Error handling

The function either returns a complete flattened object or throws. It never returns a partial result, and it never returns `null` or `undefined`.

All errors are instances of the built-in `Error` class or one of its standard subclasses. The module does not define custom error classes, because the deploy pipeline only distinguishes between "configuration accepted" and "configuration rejected" and shows the message to the engineer. Tests check errors with `assert.throws` and a regular expression on the message, so the exact wording is free as long as the required information is present. A message such as ``invalid configuration key "db.host" at settings`` is a good model.

The situations that cause an error are exactly those listed in the key validation rules and the value checks. Nothing else is an error. In particular, deep nesting, very long strings, very long keys, keys with unusual characters, large numbers of keys, and duplicate scalar values are all fine.

Errors must be thrown synchronously from the call to `flattenConfig`. The function is not asynchronous and does not return a promise.

The error message must never contain the value of a setting, only keys and paths. Configuration values may include connection strings and other sensitive data, and error messages end up in deploy logs that a much wider group of people can read than the configuration repository itself. For a non-finite number, a message like ``non-finite number at limits.rate`` is fine; a message that includes `Infinity` is also acceptable since that value is not sensitive, but the function must not get into the habit of echoing values, so the simplest approach is to leave values out of messages entirely.

If the function throws, the caller discards the deployment and shows the message in the deploy log and the web console. Nothing is written to the settings store, which is why it matters that the function validates the whole document before the caller writes anything.
