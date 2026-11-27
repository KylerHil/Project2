## Value checks

Besides the key checks, the function checks the values it meets while walking the document. There are two cases to handle.

**Non-finite numbers.** The numbers `NaN`, `Infinity` and `-Infinity` cannot be stored in the settings store, whose wire format is JSON, and they always indicate a mistake: usually a computed value in a TypeScript configuration builder that divided by zero. When the function meets a non-finite number anywhere in the document, it throws an `Error`. The message must contain the flattened key at which the value was found, so that the engineer knows which setting is broken. For a document `{ limits: { rate: Infinity } }`, the message must contain `limits.rate`.

**Undefined values.** As described in the data model, a property can occasionally hold `undefined` at runtime even though the types forbid it. Such a property is skipped silently: it produces no entry in the output, and it is not an error. This mirrors what `JSON.stringify` does with undefined properties, which is how those values were handled by the previous implementation, and some services rely on it to switch settings off by leaving them undefined in their builders. A property whose value is `undefined` is skipped even if its key would otherwise be invalid, because the key never reaches the output.

All other values that can legitimately appear in a configuration document are scalars, objects or lists, and they are handled by the rules for those kinds of values. The function does not need to defend against functions, symbols, `bigint` values or class instances, because the parser never produces them and the type system prevents builders from adding them through typed code.

Value checks and key checks happen during the same single walk over the document. Whichever problem is met first in the walk determines the error. Because the walk order is fixed, the error for a given document is always the same.
