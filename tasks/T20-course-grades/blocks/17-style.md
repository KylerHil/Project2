## Code style

The `grading` package is written in TypeScript with `strict` mode enabled and is published as ES modules. Code in this package follows a few conventions that reviewers check on every change.

Prefer small, pure helper functions with descriptive names over a single long function. A typical implementation has a helper for the mean of an array, a helper for rounding to one decimal place, a helper that turns a final percentage into a letter, and a comparator for the output order. Helpers that are not part of the public API are not exported. Avoid classes; the package works on plain objects, and the types are declared as interfaces so they can be shared with the front end.

Use `const` by default and `let` only when a variable really changes. Use `readonly` array types for parameters that are not modified, as in the `students` parameter of `courseGrades`. Avoid `any`, non-null assertions and type casts; the inputs are fully typed and the code should not need them. Prefer `for...of` loops or array methods such as `map`, `filter` and `reduce` over index-based loops when the index is not needed.

Do not import third-party packages. The package has no runtime dependencies, and adding one requires approval from the security review group, which is not granted for small utilities such as sorting or rounding helpers. Node.js built-in modules are not needed either, because the function does no input or output.

Comments should explain why something is done, not restate what the code does. Business rules that came from the registrar or the academic senate are worth a one-line comment so future maintainers do not simplify them away. Keep line length under 100 characters and let the formatter handle the rest.

Name the exported function and types exactly as declared, since the front end imports them by name from the package.
