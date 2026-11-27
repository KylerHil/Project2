## Code style

The `tollbooth-metrics` package is written in TypeScript with `strict` mode enabled, compiled as ES modules, and targets the Node.js version used by the rest of the platform. The module that contains `latencyReport` exports only the two interfaces and the function declared in its public signature. Helper functions and helper types may exist in the same file, but they stay private and are not exported, so that the public surface of the package does not grow by accident.

Prefer small pure helper functions with descriptive names, for example one helper that decides whether a sample is included, one that builds the endpoint key, and one that computes the statistics for a list of durations. Each helper should be understandable without reading the others. Avoid classes, inheritance and mutable module-level variables in this module; plain functions and plain objects are the house style for data-processing code.

Use `const` by default and `let` only where reassignment is needed. Use `Map` for grouping by a string key rather than plain objects, because route strings can contain characters that are awkward as property names and because a `Map` avoids accidental collisions with inherited properties such as `constructor`. Use `for...of` loops or array methods as you prefer; the team does not enforce one over the other, but nested callbacks more than two levels deep are discouraged in review.

The package has no runtime dependencies, and this function must not import any third-party or Node.js built-in modules. Utility libraries for statistics or collections are not needed for an operation of this size, and every dependency added to the gateway's monitoring stack has to pass a security review.

Comments should explain why a rule exists rather than restate what the code does. A short comment next to each exclusion rule, pointing to the reason it exists, has proven useful during incident reviews. Formatting is handled automatically by the shared formatter configuration.
