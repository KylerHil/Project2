## Code style

The `roster-rules` package uses TypeScript in strict mode with ES modules. It is bundled for the browser as well as run on Node.js, so it must stick to standard language features. This module exports the declared types and the single function `canAssignShift`; everything else stays private.

Prefer small pure helpers with descriptive names, such as `overlaps(a, b)` for two time ranges, `weekOf(time)` and `lengthOf(shift)`. The main function should read as a short sequence of rule checks, each adding its reason code to the list when the rule is broken, which makes it easy for reviewers to match the code against the documented rules. Picking out the worker's active shifts once, near the top, and using that list in each rule keeps the filtering logic in one place.

Use `const` wherever possible. Plain loops and array methods such as `some`, `filter` and `reduce` are all fine; choose whichever reads most clearly for each rule. Avoid classes, enums and namespaces, and do not import any packages.

Write reason codes as string literals where they are added. Do not build them from parts or derive them from rule names, because developers search the codebase for the exact codes when investigating a manager's report.

Keep numeric constants that have a meaning, such as the number of minutes in a week, in named constants at the top of the module rather than writing them inline.

Comments should explain why a rule exists, not restate the code. A short comment noting, for example, that shifts are attributed to the week in which they start because payroll does the same saves future readers a trip to the documentation.

Formatting follows the repository's Prettier configuration: two-space indentation, double quotes, semicolons and a line width of 110 characters. The CI pipeline rejects unformatted code.
