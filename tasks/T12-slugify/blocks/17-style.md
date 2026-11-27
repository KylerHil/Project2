## Code style

The project is written in TypeScript with `strict` mode enabled and uses ES modules. The module for this function exports exactly the function shown in the signature. Helper functions and constants may be defined in the same file but must not be exported, because other modules are not supposed to depend on them.

The main function should read as a short pipeline of clearly named steps, such as folding diacritics and lower-casing the text, removing apostrophes, replacing ampersands, and turning separators into hyphens, with each step applied in the order this specification requires. Each step that is more than a single expression should be a small named helper, so that a reviewer can check each rule against this specification independently.

Give regular expressions and fixed strings descriptive constant names. Comments should explain the reason for a rule when it is not obvious, for example why only two kinds of apostrophe are removed, or why letters such as `ß` are not transliterated, and may refer to the product decisions described in this specification. They should not restate what each line does.

Avoid classes, mutable module-level state and clever one-liners that are hard to review. Do not use `any`. Prefer `const` over `let`, and do not reassign the `title` parameter; give each intermediate result its own name instead.

Do not import anything. The module has no runtime dependencies, and Node.js built-ins are not needed, because `String.prototype.normalize`, `toLowerCase` and regular expressions are all part of the language. Do not use locale-dependent methods, as explained in the purity rules. Formatting follows the project's Prettier configuration, with two-space indentation, double quotes, semicolons and a line width of 110 characters, and the code must compile without errors under the project's strict compiler settings.
