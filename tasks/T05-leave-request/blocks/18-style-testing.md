## Code style and testing

The project uses TypeScript in strict mode with ES modules, running on the current Node.js LTS release. The module exports the declared types and the single function `validateLeaveRequest`; everything else stays private. Prefer small pure helper functions with descriptive names, such as a helper that parses a date string into its parts and a helper that converts parts into a day number. Avoid classes, enums and namespaces in this module, and do not import any packages, including Node.js built-ins; nothing here needs them.

Use `const` wherever possible and avoid mutation except for building the result array. Keep each rule in its own small block of code so that a reviewer can match it against the documentation. Comments should explain why a rule exists, not restate the code. The codes are written as string literals at the point where each error is created.

The module is covered by unit tests written with `node:test` and `node:assert/strict`. Tests construct requests and policies directly, usually starting from a valid baseline request and changing one or two fields, and call `validateLeaveRequest`. Nothing is mocked, because the function is pure and has no dependencies. Inputs are frozen in some tests to check that nothing is written.

Because the order of errors is not significant, tests extract the codes, sort them, and compare the sorted list against the expected one. A test that expects no errors compares against an empty list. Messages are never compared, so implementations are free to word them as they like.

The test suite covers valid requests of every leave type, invalid and backwards dates, disallowed types, notice for planned and unplanned leave, half days, the payroll lock, the leave year, and combinations of independent errors. When a rule changes, add a test for the new behaviour before changing the code, and keep the old tests unless the documentation explicitly retires the old behaviour.
