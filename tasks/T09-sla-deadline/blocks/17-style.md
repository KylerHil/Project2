## Code style

The project is written in TypeScript with `strict` mode enabled and uses ES modules. The module for this function should export exactly the types and the function shown in the signature, with the same names and shapes. Additional helpers may be defined in the same file but should not be exported, because other modules are not supposed to depend on them.

Prefer small, pure helper functions with descriptive names, for example a function that parses a date string into year, month and day, one that returns the weekday of a date, one that returns the following date, and one that decides whether a given date is a business day. Each helper should do one thing. Avoid classes, mutable module-level state, and clever one-liners that are hard to review.

Name constants for the important numbers rather than repeating literals. Business hours, the number of SLA minutes in a business day, and the budget table should each have a clearly named constant. Comments should explain the reason for a rule when the reason is not obvious from the code, but there is no need to restate what each line does.

Do not import anything. The module has no runtime dependencies, and Node.js built-ins are not needed for this calculation. Do not use `any`; the types in the signature are precise enough to type everything in the implementation. Use `readonly` for arrays that are not modified, and prefer `const` over `let` wherever possible.

Formatting follows the project's Prettier configuration: two-space indentation, double quotes, semicolons, and a line width of 110 characters. The code will be formatted automatically on commit, so there is no need to hand-format it carefully, but it must compile without errors or warnings under the project's `tsconfig.json`, which also enables `noUnusedLocals` in the main build.
