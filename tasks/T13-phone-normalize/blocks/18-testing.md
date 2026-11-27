## Testing approach

The test suite uses the built-in `node:test` runner and `node:assert/strict`, with no third-party test libraries. Tests import the function from the module under test and call it only through its exported signature.

The suite is organised by behaviour rather than by country. There are groups for input cleaning, for the plus sign, for national-format numbers, for international-format numbers, for the validity checks, for the default country argument, and for the general properties of the result. Within each group, cases are written as small tables of input, default country and expected result, and each table row is asserted with `assert.equal` so that a failure message shows the exact input.

Every successful example in the suite is also checked for two properties: that the result matches the E.164 pattern described in this specification, and that normalising the result again, with the same default country, returns the same string. These property checks are cheap and have caught regressions more than once, including the stray trunk prefix bug from the quick-fix era.

Test inputs use numbers from the ranges that the national regulators reserve for drama and documentation wherever such ranges exist, for example `555-01xx` numbers in North America and `020 7946 0xxx` in London. Real customer numbers must never appear in the repository, not even in a redacted form, and reviewers will reject test data that looks like it was copied from production.

When a bug is found in production, the raw input (after replacing the digits with a reserved-range equivalent that has the same shape) is added to the suite before the fix is written. The goal is that every past incident is represented by at least one test row.

Tests must be deterministic and fast. The whole suite runs in well under a second, and it must not depend on the time zone, the locale or the environment of the machine that runs it.
