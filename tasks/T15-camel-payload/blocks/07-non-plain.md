## Objects that are not plain objects

Payloads normally come straight from `JSON.parse`, so every object in them is a plain object. However, the gateway has a small number of hand-written endpoints that assemble a response in TypeScript before passing it through the same conversion, and those responses occasionally contain values that are not plain objects, most commonly `Date` instances created when merging cached data, and once a `Map`.

Values that are objects but not plain objects, and not arrays, are passed through unchanged as the very same reference. The function does not look inside them, does not convert any of their properties, and does not copy them. A `Date` stays the same `Date` instance, and a `Map` stays the same `Map`, with its own keys untouched.

To decide whether a value is a plain object, the function checks its prototype: an object whose prototype is `Object.prototype` or `null` is plain, and any other object is not. Objects created with `Object.create(null)` count as plain, because some of the hand-written endpoints use them as dictionaries.

This rule is deliberately conservative. Converting the properties of a class instance could break invariants that the class maintains, and copying it would lose its prototype and methods. Passing it through means the serializer later decides how to represent it in JSON, which for a `Date` means its ISO string through `toJSON`, exactly as the clients expect.

Functions, symbols and `undefined` cannot appear in a payload that comes from JSON. If a hand-written endpoint puts one there by mistake, the function passes it through unchanged as well and leaves it to the serializer to drop it. The function does not throw for such values; they are not its concern.

The check for plain objects is applied to every object value the function meets, at the top level and at any depth inside plain objects and arrays.
