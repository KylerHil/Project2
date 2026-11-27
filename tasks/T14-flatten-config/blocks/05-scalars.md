## Scalar values

Every scalar found in the document appears in the output under its flattened key, with exactly the same value and the same JavaScript type. Strings stay strings, numbers stay numbers, booleans stay booleans, and `null` stays `null`. The function must not convert values to strings, even though some older tools display everything as text. The settings store is typed, and a service that reads `replicas` expects the number `3`, not the string `"3"`.

This includes values that look like other types. The string `"true"` stays a string, the string `"0042"` stays a string with its leading zeros, and the empty string stays the empty string. YAML type resolution has already happened in the parser, and `flattenConfig` must not second-guess it.

A `null` value is a real scalar and produces an entry. In Harbor's configuration conventions, `null` means "explicitly unset", which is different from the key being absent: a service that reads an explicitly unset key gets `null` and knows not to apply its built-in default. So `{ proxy: { url: null } }` flattens to `{ "proxy.url": null }`, and the key must be present in the output.

Numbers are copied as they are, including negative numbers, zero, and fractional values such as `0.75`. Negative zero is copied as negative zero; the function does not normalise it. Integers larger than the safe integer range do not occur because the parser is configured to read such values as strings.

Numbers that are not finite are handled differently from all other scalars. They are not valid configuration values and are covered by the value checks.

Booleans need no special treatment. YAML spellings such as `yes`, `on` or `True` have already been resolved, or left as strings, by the parser according to its own rules, and the function sees only the resulting JavaScript value.

The value checks and the key checks apply to every scalar and every key, wherever it appears in the document.
