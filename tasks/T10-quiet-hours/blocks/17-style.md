## Code style

The project is written in TypeScript with `strict` mode enabled and uses ES modules. The module for this function should export exactly the types and the function shown in the signature, with the same names and shapes. Helper functions may be defined in the same file but should not be exported, because other modules must not depend on them.

Prefer small, pure helper functions with descriptive names, for example one that returns the applicable lead time, one that computes the starting point, one that rounds down to the grid, and one that returns the minute of the day. Each helper should do one thing, and the main function should read as a short sequence of steps in the order the specification describes them.

Give the important numbers names. The length of a day in minutes, the size of the delivery grid, the evening-before offset for all-day events and the maximum lead time should each be a named constant rather than a literal repeated in the code. Comments should explain why a rule exists when that is not obvious, and may refer to the product decisions described in this specification, but they should not restate what each line does.

Avoid classes, mutable module-level state, and clever one-liners that are hard to review. Do not use `any`; the declared types are precise enough to type the whole implementation. Prefer `const` over `let`, and do not reassign function parameters.

Do not import anything. The module has no runtime dependencies, and Node.js built-ins are not needed, because the calculation uses only integer arithmetic. Formatting follows the project's Prettier configuration, with two-space indentation, double quotes, semicolons and a line width of 110 characters. Code is formatted automatically on commit, but it must compile without errors under the project's strict compiler settings, on the server and in the mobile build alike.
