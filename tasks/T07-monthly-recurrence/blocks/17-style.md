## Code style

The `schedules` package uses TypeScript in strict mode with ES modules and runs on the current Node.js LTS release. Each schedule type lives in its own module, and this module exports only the `MonthlyRule` type and the `expandMonthly` function. Everything else stays private.

Prefer small pure helpers with descriptive names, such as `parseDate`, `formatDate`, `monthIndex`, `daysInMonth` and `isLeapYear`. The main function should read as a short loop over candidate months that mirrors the documentation: validate the parameters, find the first candidate month, and for each candidate month work out the occurrence date, apply the start date, end date and skip dates, and stop when enough occurrences have been found or the horizon is reached.

Use `const` wherever possible. A single `for` loop bounded by the horizon constant is the clearest way to iterate; avoid recursion, generators and higher-order tricks that make the stopping conditions harder to see. Keep the parameter checks at the top of the function, before any other work, so that reviewers can see at a glance that they happen first.

Avoid classes, enums and namespaces. Do not import any packages, including Node.js built-ins and date libraries; nothing here needs them.

Use named constants for numbers that have a meaning, such as the horizon, rather than writing them inline in the loop. Numbers that are simply part of the date format, such as the 12 in month index arithmetic, may be written inline.

Comments should explain why something is done, not restate the code. For instance, a comment next to the start date comparison might mention that only the first candidate month can produce a date before the start date, which is why the comparison is cheap to keep in the loop.

Formatting follows the repository's Prettier settings: two-space indentation, double quotes, semicolons and a line width of 110 characters.
