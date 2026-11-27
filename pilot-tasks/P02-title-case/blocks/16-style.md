## Code style

The module is written in TypeScript with `strict` mode enabled, compiled as an ES module and bundled into both the server and the browser builds. Implementations must compile cleanly with all strict options, including `noUncheckedIndexedAccess`, without type assertions, non-null assertions or `any`. Indexing into a string with brackets returns `string | undefined` under that option, so prefer `charAt`, `slice` or string methods where they read more naturally.

Prefer small pure helper functions with descriptive names over one long function. A helper that formats a single part, another that formats a single word by splitting it at hyphens, and a top-level function that normalises whitespace and joins the words is the shape the team expects, but any clear structure is acceptable. Helpers are module-private; the module exports only `toTitleCase`.

Use `const` by default and `let` only where reassignment is genuinely needed. Prefer array methods such as `map` and `join` to manual loops when the result reads clearly, but do not chain so many of them that the logic becomes hard to follow. Regular expressions should be written with a short comment explaining what they match, because the copy desk occasionally reads this code to settle disputes about house style.

Do not import third-party packages. Several title-casing libraries exist, but each implements a slightly different style guide, and the copy desk wants the house rules implemented exactly as written here. Node.js built-in modules are also not allowed, because the module runs in the browser.

Comments should explain why a rule exists, ideally with an example, rather than restate the code. Name constants in `UPPER_SNAKE_CASE` and functions in `camelCase`. Formatting follows the repository's Prettier configuration: two-space indentation, double quotes, trailing commas and a print width of 100 characters.

Exported functions have explicit return types. The exported function keeps exactly the signature shown, with a single `title` parameter and a `string` return type.
