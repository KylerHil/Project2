## Code style

Packwell's backend is written in TypeScript with `strict` mode enabled and compiled as ES modules for Node.js. The stock module follows the same conventions as the rest of the codebase.

Prefer small, named helper functions over one long function body. A typical implementation has a helper that normalises a SKU, a helper that decides whether a movement counts, a helper that adds a signed quantity to the running totals for one warehouse and SKU, and a final step that removes zero entries. Helpers that are only used inside the module should not be exported; the module's public surface is exactly the types and the single function in the signature.

Use `const` by default and `let` only where a variable is reassigned. Do not use `var`. Do not use classes for this module; plain functions and plain objects are enough. A `Map` may be used internally for the running totals, but the returned value must be built from plain objects, because callers serialise it with `JSON.stringify`, and a `Map` would serialise as an empty object.

Use a `switch` on `movement.kind` so that TypeScript narrows each branch to the correct member of the union. This is how the rest of the codebase handles discriminated unions, and it lets the compiler prove that every kind is handled. Avoid type assertions such as `as Receipt`; with narrowing they are never needed.

Do not import third-party packages. The function has no dependencies and must not pull in utility libraries for grouping or summing. Node.js built-in modules are not needed either.

Comments should explain why a rule exists, not restate what the code does. A short comment next to each skipping rule, naming the operational reason behind it, is helpful for the next maintainer. Keep line length under 110 characters and use the project's two-space indentation. Formatting is applied automatically by the project's formatter on commit, so minor layout differences are not a concern during review.
