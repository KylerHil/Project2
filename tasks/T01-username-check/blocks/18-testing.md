## Testing

`checkUsername` is covered by unit tests that run with Node's built-in test runner. The tests import the function directly, build inputs inline, and compare the returned object with `assert.deepEqual` or check its `code` field. There are no mocks, fixtures or database connections, because the function is pure and takes everything it needs as arguments.

Each rule has its own group of tests, with at least one name that passes the rule and one that fails it. Boundary values are tested explicitly: names of exactly 2, 3, 20 and 21 characters, a name starting with a digit and one ending with a digit, and pairs of separators in every combination. The reserved words are checked in several letter-case variants, and there is a test that a name merely containing a reserved word is accepted.

There are separate tests for the order of checks. Each of them uses a candidate that breaks two or more rules and asserts that the earlier code is reported. These tests have caught real regressions: once, a refactor moved the reserved check before the character check, and the migration summaries for two societies suddenly showed dozens of `RESERVED` names that were really invalid.

Tests for the taken list use small arrays written inline, such as two or three existing names, and check both collisions and near misses. They also check that an empty list is accepted and that legacy entries which would fail today's rules do not cause errors. One test passes a frozen array to make sure the function does not modify its input.

When a bug is reported by support, the first step is to add a failing test with the exact name from the ticket, with any personal details replaced, and then fix the function. The test suite runs in under a second, and continuous integration runs it on every pull request together with the type check. A pull request that changes the rules must update the tests, this document, and the front end's messages in the same change.
