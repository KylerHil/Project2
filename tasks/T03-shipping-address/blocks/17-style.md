## Code style

The checkout service is written in TypeScript with `strict` mode and ES modules. The module containing `validateAddress` exports exactly the declared types and the function. Helper functions, types and constants may be defined in the same module but should not be exported, so that other modules do not start depending on them.

Organize the code around fields. A small helper that checks one field and returns at most one error, or a short block per field inside `validateAddress`, makes it easy to see what happens to each field and in which order the errors appear. Avoid classes and builder objects; the rest of the checkout service uses plain functions and data.

Keep country-specific data in lookup tables keyed by country code, such as a table of postal code patterns and a table of which methods are available where. Avoid long chains of `if` statements on the country code spread through the function, because adding a country should mean adding one entry per table, not editing many places.

Use `const` by default and `let` only when a value changes. Avoid `any`, non-null assertions and unchecked type casts. A type guard that narrows a trimmed country string to the supported country codes is a good way to make the lookup tables type-safe. Use `===` for comparisons.

Regular expressions should be anchored at both ends when they check the whole value, and they should be written so that a reader can match them against the formats in this document. Add a short comment next to each postal code pattern with an example of a valid value.

Do not import third-party packages. Address libraries exist, but they bring large data files and opinions about formats that do not match the carriers' requirements. Node.js built-in modules are not needed either. Formatting follows the repository's Prettier configuration, which the pre-commit hook applies automatically.
