## Testing

The function is covered by unit tests written with the `node:test` runner and `node:assert/strict`. Each test builds a small array of samples by hand, usually with a helper that fills in default values so that only the fields relevant to the test need to be written out, calls `latencyReport`, and compares the result with the expected rows using `deepEqual`. Because the function is pure, the tests do not mock anything, do not need a clock, and do not touch the file system.

The tests are organised by rule. There are tests for an empty batch, for endpoint key normalisation of methods and routes, for separating methods on the same route, for each exclusion rule (synthetic traffic, aborted requests, invalid durations) on its own, for combinations of exclusions, for the summary statistics of single and multiple samples, for the ordering of rows by count and by endpoint key, for fractional durations, and for the guarantee that the input is not modified. The purity test passes frozen arrays and frozen sample objects, so an implementation that sorts or edits its input fails with a `TypeError`.

Tests compare whole rows rather than individual fields wherever practical, because a row with an unexpected extra field is a contract violation that a field-by-field check would miss. Expected durations in tests are written as literal numbers, and tests never compute expected values with the same logic as the implementation.

When a bug is fixed, a regression test reproducing the original batch is added next to the rule it concerns. Several of the current tests come from real incidents, reduced to the handful of samples needed to show the problem, with comments describing the incident.

Continuous integration runs the test suite and the TypeScript compiler in strict mode on every pull request. A change to this package cannot be merged unless both pass and the platform team has approved it. Test names describe the rule being checked, in plain words.
