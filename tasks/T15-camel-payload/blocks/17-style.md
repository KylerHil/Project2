## Code style for this module

The module is TypeScript compiled with `strict` enabled. The function accepts and returns `unknown`, which is deliberate: the payload structure is not known statically, and using `unknown` forces the implementation to narrow every value before using it. Do not change the parameter or return type to `any`, and do not use `any` internally. Narrow with `typeof`, `Array.isArray`, explicit `null` checks and `Object.getPrototypeOf`.

Split the implementation into small private helpers: one that converts a single key, one that decides whether a value is a plain object, and one recursive function that converts a value. The exported function can simply delegate to the recursive one. The key-conversion helper should be a pure function from string to string, so that it is easy to reason about in isolation.

Use `const` by default, `let` only where reassignment is needed, and never `var`. Prefer `for...of` loops over `Object.keys(...)` when building result objects, because they make the order of insertion obvious. Do not use `for...in`, which would visit inherited enumerable properties.

When building a result object, create it with an object literal (`{}`) and assign properties one by one. For input objects whose prototype is `null`, the result may still be an ordinary object literal; tests compare results structurally and do not check the prototype of plain-object results.

Keep comments short and focused on why. The rules for unusual keys are a good place for comments, because each of them exists for a historical reason that is not obvious from the code.

The module exports exactly one function, as declared in the signature. Helpers stay private and are not exported for testing; tests exercise them through the public function. No default export is used, and the module has no side effects on import. Type guards, such as a helper whose return type is `value is Record<string, unknown>`, are welcome, since they keep the narrowing in one place and make the recursive function easier to read.
