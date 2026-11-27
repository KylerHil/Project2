## Code style

The signup service is written in TypeScript with `strict` mode enabled and ES modules throughout. The module that contains `checkUsername` should export exactly the declared types and the function, nothing else. Helper functions and constants may be defined in the same module without exporting them.

Prefer small, named helper functions over one long function body when a check is more than a line or two. A helper such as `isSeparator(ch)` or a constant such as `MIN_LENGTH` makes the rules easy to find when someone needs to change them. Do not use classes for this module; the rest of the package is written as plain functions and data, and a class with a single method would stand out in review.

Constants for the limits and the reserved words should be declared once at the top of the module. Do not import them from configuration files or environment variables: the rules are part of the code and change only through code review. Regular expressions are welcome for the character checks, but keep them simple and readable, and add a short comment when the intent is not obvious from the pattern alone.

Do not import any third-party packages. The signup service keeps a short dependency list on purpose, and validation libraries have caused version conflicts with the front end in the past. Node.js built-in modules are not needed for this function either.

Use `const` by default and `let` only where a value really changes. Avoid `any`; the declared types are enough. Comparison should use `===`. Write the result objects as object literals that match the `UsernameResult` interface exactly; the API serializes them directly, so extra properties would leak into the JSON response and break the front end's strict response schema.

Formatting follows the repository's Prettier settings: two-space indentation, double quotes, semicolons and trailing commas. Reviewers will not block a change over formatting, because the pre-commit hook rewrites it, but readable names and a clear order of checks are expected.
