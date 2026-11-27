## Code style

The project uses TypeScript in strict mode with ES modules. All compiler strictness flags are enabled, including `noImplicitAny`, `strictNullChecks` and `noUncheckedIndexedAccess`, so implementations should be written to compile cleanly under those settings without type assertions or `any`. Prefer `const` over `let`, and prefer `readonly` parameter types where the function does not need to change its input, which for this module is always.

Prefer small pure helper functions and descriptive names. A helper that answers a single question about one existing appointment, with a name that says what the question is, is easier to review than a long boolean expression inside a loop. Helpers should be module-private unless they are part of the public signature. Name booleans as predicates, such as `isSameRoom` or `holdsRoom`, so that conditions read naturally.

Avoid classes for this module. The team settled on plain functions and plain data for all scheduling logic, partly because the objects come straight from JSON and partly because classes made the old code harder to test. Do not add methods to the appointment objects or wrap them in other types.

Do not import third-party packages; the function has no dependencies. The backend does use a date library elsewhere, but because times are already integer minutes it is not needed here and must not be pulled in. Node.js built-in modules are not needed either.

Comments should explain why a rule exists rather than restate what the code does. A short comment above each non-obvious condition, pointing to the business reason, is welcome. Large block comments that duplicate this document are not.

Formatting follows the repository's Prettier settings: two-space indentation, double quotes, trailing commas where valid, and a line width of 100 characters. Exported functions have explicit return types. The module exports exactly the types and function shown in the signature and nothing else, so that the public surface stays small and easy to review.
