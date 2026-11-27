## Code style for this module

The module is written in TypeScript with `strict` enabled and with `noUncheckedIndexedAccess` turned on in the repository configuration. Indexing into the country table or into a string must therefore handle the possibility of `undefined`, typically by checking the result before using it. Do not silence the compiler with non-null assertions; reviewers reject `!` on index expressions in this repository.

The country table should be a single constant, declared once at the top of the module, typed with a small interface describing a country row: calling code, trunk prefix, minimum length and maximum length. Use `as const` or `Readonly` types so that accidental mutation is a type error. Helper functions should take the row they need as a parameter rather than looking it up again.

Prefer small, named helper functions over one long function body. A typical structure has one helper for cleaning the raw input, one for resolving the country row and the national significant number, and one for the validity checks. Each helper should return `null` on failure so that the main function can return early with a simple check. Avoid exceptions for control flow; there is no situation in which this module needs to throw.

Use `const` by default and `let` only where a value is reassigned. Do not use `var`. Do not use `any`; the inputs are strings and the output is `string | null`, so there is no need for it. String operations should use the standard methods (`startsWith`, `slice`, `trim`, `toUpperCase`) rather than manual index arithmetic wherever that is clearer.

Comments should explain why, not what. A comment next to the trunk prefix handling that mentions the history of the quick fix described in the module history is useful; a comment that says "remove first character" is not.

The module must export exactly the function declared in the signature. Helpers and the country table stay private to the module, and no default export is used.
