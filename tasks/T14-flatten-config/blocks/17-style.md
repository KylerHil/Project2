## Code style for this module

The module is TypeScript compiled with `strict` enabled. Avoid `any`; when inspecting a value of type `ConfigValue`, narrow it with `typeof`, `Array.isArray` and explicit `null` checks, in that order of preference. Note that `typeof null` is `"object"`, so the `null` check must come before any test that treats a value as an object. Reviewers will ask for an explicit `null` check even where a later condition would happen to handle it correctly.

Prefer a single recursive helper that takes the current value and the flattened key built so far, and writes into a result object passed down from the exported function. Returning and merging intermediate objects at each level works, but it is slower and harder to read, and the performance expectations rule out building intermediate copies.

The exported function should be short: create the result object, call the helper for each top-level entry, and return the result. Validation should happen inside the helper, at the point where a key or value is first examined, so that errors carry the right path.

Use `const` by default, `let` only where reassignment is needed, and never `var`. Use `Object.keys` to enumerate object properties. Use template literals for building error messages, and plain string concatenation or template literals for building keys, whichever reads better.

Do not use classes. The module exports exactly the declarations in the signature: the three types and the function. Helper functions stay private to the module and are not exported, even for testing; the tests exercise them through the public function.

Comments should explain decisions that are not obvious from the code, such as why `undefined` properties are skipped or why empty containers produce nothing. They should not restate what the code does. Keep each function short enough to read without scrolling.
