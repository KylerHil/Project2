## Testing

The `grading` package is tested with the built-in Node.js test runner and the strict assertion module. Tests construct `Student` and `Weights` objects directly, usually through a small factory that fills in default values, and call `courseGrades` with them. There is nothing to mock, because the function is pure and has no dependencies.

The test suite covers each rule separately: weight scaling, exclusion of withdrawn and auditing students, component averages, unavailable components, rounding, letter boundaries, row order, extra credit, empty input and purity. Most tests use a single section with a handful of students and compare the returned rows with `deepEqual`, which also checks that no extra fields are present and that `null` is used for unavailable values rather than `undefined`.

Expected values in tests are written as literal numbers rather than computed in the test. Test data is chosen so that every expected value can be worked out by hand and so that floating point rounding cannot affect the rounded result. When a reviewer cannot reproduce an expected value with a calculator, the test is rewritten with simpler numbers.

Purity is tested by deep-freezing the input before calling the function. Any in-place modification then throws in strict mode, which makes the failure obvious and points directly to the offending line.

Every bug report about a wrong grade gets a regression test before the fix is merged, named after the support ticket. The suite runs in continuous integration on every pull request and on the release branch, and a failing test blocks the release. Coverage is not measured as a number; instead, reviewers check that each rule described in this specification has at least one test that would fail if the rule were broken.

Tests live next to the module in a file with the `.test.ts` suffix and run in well under a second on any machine.
