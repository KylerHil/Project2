## Code style

The project is written in TypeScript with `strict` mode enabled and uses ES modules. The module for this function should export exactly the types and the function shown in the signature, with the same names and shapes. Helper functions may be defined in the same file but must not be exported, because other modules are not supposed to depend on them.

Prefer small, pure helper functions with descriptive names, for example one that finds the column positions from the header, one that reads and trims a cell at a position, one that decides whether a row is blank or a comment, one that checks an email address, and one that builds a customer from a row. Each helper should do one thing, and the main function should read as a short loop over the rows that calls them in order.

Use named constants for the lists of required and optional column names and for the set of plan names, instead of repeating string literals throughout the code. Comments should explain why a rule exists when that is not obvious, for example why ids are compared case-sensitively, but should not restate what each line does.

Avoid classes, mutable module-level state, and clever one-liners that are hard to review. Do not use `any`; the declared types are precise enough to type the whole implementation, and a cell read from a row can be typed as `string | undefined` where the row might be too short. Prefer `const` over `let`, and do not reassign function parameters.

Do not import anything. The module has no runtime dependencies, and Node.js built-ins are not needed for this task. Formatting follows the project's Prettier configuration, with two-space indentation, double quotes, semicolons and a line width of 110 characters. The code is formatted automatically on commit, but it must compile without errors under the project's strict compiler settings.
