## Testing

`checkPassword` is covered by unit tests that run with Node's built-in test runner and `node:assert/strict`. The tests import the function directly, build each candidate and context inline, and compare the returned array with `assert.deepEqual`. There are no mocks or fixtures, because the function is pure.

Each rule has a group of tests with at least one candidate that passes the rule and one that breaks it. Boundary values are tested explicitly: member passwords of 9 and 10 characters, admin passwords of 13 and 14 characters, and passwords of 128 and 129 characters. A separate test uses emoji to make sure length is counted in code points. The username and email rules are tested with mixed-case candidates and with values shorter than three characters, which must be ignored.

Because the function reports every problem, many tests check that two or more codes appear together and in alphabetical order. A typical test passes the empty string and expects the codes for a missing letter, a missing digit and a short length, plus the symbol code when the role is admin. These tests protect against implementations that stop after the first problem, which the front end checklist would not handle well.

Tests never use real users' passwords, even from old incidents. When a support ticket reveals a pattern that the policy should catch, the test uses an invented password with the same shape. Test names describe the rule, not the incident, so the test file can be shared with auditors.

There is also one test that passes a frozen context to make sure the function does not modify its input, and one that calls the function twice with the same input and compares the results to catch accidental state. Continuous integration runs the suite together with the type check on every pull request. A change to the policy must update the tests, this document, and the front end translation files in the same pull request.
