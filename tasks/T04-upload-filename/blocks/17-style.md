## Code style

The upload service is written in TypeScript with `strict` mode and ES modules. The module that contains `validateUpload` exports exactly the declared types and the function. Helper functions and constants may be defined in the same module but should not be exported, so other modules do not come to depend on them.

Write one small, clearly named check per rule, such as `hasForbiddenCharacter(name)` or `extensionOf(name)`, and let `validateUpload` call them and collect the codes. Collect the codes in a way that naturally avoids duplicates, such as a `Set`, and sort them once at the end. Avoid classes and builder objects; the rest of the upload service uses plain functions and data.

Computing the extension is a good candidate for a helper, because several rules depend on it and the edge cases are easy to get wrong: a period at the start, a period at the end, several periods, or none. A helper that returns the lowercased extension, or `null` when there is none, keeps those edge cases in one place.

Keep the table of allowed types as a single constant that maps each extension to its expected MIME type, with the size limits as named constants next to it. Do not spread the list of extensions across several places in the code, because adding a type should mean adding one line to one table.

Use `const` by default and `let` only when a value changes. Avoid `any`, non-null assertions and unchecked type casts. Use `===` for comparisons. When a regular expression is the clearest way to express a rule, keep it short, anchor it when it should match the whole value, and add a comment with an example.

Do not import third-party packages. MIME type and file name libraries exist, but they bring large tables and rules that do not match Paperwell's needs, and the module is bundled into the tenant portal, where every kilobyte matters. Formatting follows the repository's Prettier configuration, applied by the pre-commit hook.
