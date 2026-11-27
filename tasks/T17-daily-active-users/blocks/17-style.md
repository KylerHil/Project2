## Code style

The analytics service uses TypeScript in strict mode with ES modules, compiled with the project's shared `tsconfig`. The module that contains `dailyActiveUsers` exports the two input types and the function exactly as declared, and nothing else. Helper functions and constants used by the implementation stay private to the module.

Prefer small, named helper functions over long inline expressions when a rule deserves a name, for example a helper that decides whether an event type is engaged, or one that checks the shape of a date string. Each counting rule should be easy to find and read on its own, because reviewers of a change to DAU are usually asked "which rule did this change?" and should be able to answer by pointing at a few lines.

Use built-in `Map` and `Set` for grouping and deduplication. Do not use classes for this module; the rest of the analytics service is written as plain functions and data, and a class here would be the odd one out. Avoid `any`, non-null assertions, and type casts; the input types are precise enough that none are needed.

Do not import third-party packages. The analytics service deliberately has no runtime dependencies beyond Node.js itself, and this function needs nothing from Node.js either. Date libraries in particular are not wanted, because dates are handled as plain strings and parsing them would only introduce time-zone surprises.

Constants such as the list of engaged event types should be declared once at module level as read-only values, not rebuilt inside the function on every call and not exported. Regular expressions used for shape checks may also be module-level constants, as long as they do not use the global or sticky flags, which make `test` stateful.

Comments should explain why a rule exists rather than restate what the code does. A short comment next to each filter, pointing to the reason it exists, has proven very useful when product managers ask why a number looks the way it does.
