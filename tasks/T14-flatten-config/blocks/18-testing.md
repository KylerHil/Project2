## Testing approach

Tests use the built-in `node:test` runner and `node:assert/strict`. They import the function and its types from the module under test and use nothing else; there are no fixtures on disk and no third-party libraries.

Most tests follow the same pattern. A small configuration document is written inline as an object literal, passed to `flattenConfig`, and the result is compared with an expected object using `assert.deepEqual`. Because deep equality on objects does not consider key order, tests that care about order compare `Object.keys(result)` with an expected array of keys instead.

Every test that calls the function on a valid document first freezes the document deeply. That verifies the purity requirement as a side effect of every test rather than in a single dedicated test, and it has caught mutations introduced by refactors more than once.

Error tests use `assert.throws` with a regular expression that matches the information the message must contain: the offending key for key validation errors, and the flattened key for non-finite numbers. They do not match the full message, so that wording can be improved without changing tests.

Tests are grouped by rule: nested objects, scalar types, empty containers, key validation, value checks, and ordering. Each group has a short comment naming the rule it covers, and each test has a descriptive name, because the test names are what engineers see in the pipeline output when something fails.

Documents in tests use realistic but invented settings, such as database hosts on `.internal` domains, timeouts and feature switches. They never contain real hostnames, credentials or customer data. Tests must be deterministic and must not depend on the environment, the time zone or the locale.

When a bug is reported, a test reproducing it is added before the fix, in the group for the rule it concerns.
