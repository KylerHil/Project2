## Code style

The identity service is written in TypeScript with `strict` mode and ES modules. The policy module exports exactly the declared types and the `checkPassword` function. Helper functions and constants may be defined in the same module without exporting them; other modules must not depend on them.

Write one small, clearly named check per rule, such as `hasDigit(password)` or `containsIgnoringCase(haystack, needle)`, and let `checkPassword` call them and collect the codes. This keeps each rule easy to find when the security team asks about it, and it makes code review of policy changes much easier. Avoid classes; the rest of the identity service's policy code is written as plain functions and data.

Collect the codes in a way that naturally avoids duplicates, such as a `Set`, or check each rule exactly once so duplicates cannot arise. Sort the codes once at the end before returning. Do not rely on the order of checks for the output order; the documented order is alphabetical, and an explicit sort makes that obvious to readers.

Use `const` by default and `let` only when a value changes. Avoid `any`, non-null assertions and type casts; the declared types are enough for everything this function needs. Use `===` for comparisons. Keep regular expressions short, add a comment when the intent is not obvious, and use the `u` flag whenever a pattern deals with letters, whitespace or characters outside ASCII.

Do not import third-party packages. The identity service has a strict dependency review process because it handles credentials, and a password policy does not justify a new dependency. Node.js built-in modules are not needed either.

Formatting follows the repository's Prettier configuration: two-space indentation, double quotes, semicolons and trailing commas. The pre-commit hook applies it automatically. Reviewers focus on clarity: readable names, one check per rule, and no clever tricks that would make a security review slower.
