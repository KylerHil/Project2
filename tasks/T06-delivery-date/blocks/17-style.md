## Code style

The package uses TypeScript in strict mode with ES modules and targets the current Node.js LTS release. The module exports the declared types and the single function `estimateDelivery`. Everything else, including helpers for parsing dates, formatting dates, checking business days and stepping forward, stays private to the module.

Prefer small pure helpers with descriptive names, such as `toDayNumber`, `fromDayNumber`, `isBusinessDay`, `firstBusinessDayOnOrAfter` and `nextBusinessDayAfter`. The main function should then read as a short sequence of steps that mirrors the documentation: the processing date, the ship date, and the delivery date after transit. Reviewers check the code against the documented steps, and a function that reads in the same order is much easier to review.

Keep constants such as the transit table at the top of the module, typed so that every service level and zone has an entry. A `Record` keyed by service level whose values are arrays or records keyed by zone works well. Avoid magic numbers in the middle of the logic, except for obvious ones such as the number of milliseconds in a day.

Avoid classes, enums and namespaces. Use `const` wherever possible and plain `for` or `while` loops for stepping through days; recursion is unnecessary. Do not import any packages, including Node.js built-ins and date libraries.

Comments should explain why a rule exists, not restate the code. Where a rule exists because of an operational detail, such as the gift wrap bench handing parcels over the following morning, a one-line comment saying so helps future readers who have never visited the warehouse.

Formatting follows the repository's Prettier settings: two-space indentation, double quotes, semicolons, and a line width of 110 characters. The CI pipeline rejects unformatted code, so run the formatter before committing.
