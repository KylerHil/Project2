## Testing

The function is covered by unit tests written with Node's built-in `node:test` runner and `node:assert/strict`. Tests build events and users directly with small helper functions and call `dailyActiveUsers`, then compare the result with an expected object using deep equality. Nothing is mocked, because the function is pure and has no dependencies.

The tests are grouped by rule. Among others, there are tests for distinct counting within a date, for several dates in one call, for each engaged event type, for passive event types, for events from unknown accounts, for deleted accounts, for malformed dates, for exact matching of ids, for independence from input order, for omitted dates, and for not mutating inputs. Each rule gets at least one test that would fail if the rule were implemented incorrectly or forgotten, and tests are kept small enough that the expected result can be checked by hand.

Test data uses short, readable ids such as `"u1"` and `"u2"`, and dates within one or two weeks of each other. Customer email addresses in tests use the reserved `example.com` domain, as the project's testing guidelines require for any fake personal data. Test fixtures must never contain real email addresses or real account ids copied from production.

Inputs in the purity test are frozen with `Object.freeze`, both the arrays and every object inside them. An implementation that sorts or modifies the input in place throws a `TypeError` in strict mode and fails that test.

The analytics service's continuous integration runs these tests on every pull request, together with the type checker. A change to the counting rules must come with new or updated tests that show the change, and the comparison report from a staging backfill must be attached to the pull request so reviewers can see how historical numbers would move.

Performance is not tested in the unit suite. It is checked once per release by running a backfill of one month against a staging copy of the event store and recording the time taken.
