## Testing

The function is covered by unit tests written with the built-in `node:test` runner and `node:assert/strict`. Tests build the header and the rows directly as arrays of strings, call `parseCustomerRows`, and compare the result with `assert.deepEqual`. No CSV text is parsed in these tests and nothing is mocked, because the function is pure and its input is already split into cells.

Most tests use a small helper that builds a header and a few rows from compact literals, together with a helper that builds an expected customer with default values, so that each test only spells out the fields it is about. For example, a test for email normalisation builds a single row with an upper-case email address and checks that the resulting customer has the lower-case address and otherwise default fields.

The suite covers each rule separately. Among other things, it tests header matching with different letter case and surrounding spaces, duplicate header names, unknown columns, missing optional columns, missing required columns, trimming, short and long rows, blank rows and comment rows, required values, the email and plan rules, duplicate external ids including the case where the first row with an id is invalid, and the guarantee that inputs are not modified.

Each test checks one behaviour, so that a failing test points directly at the rule that was broken. When a user reports a problem with an import, the support team reduces the file to the smallest set of rows that reproduces it, removes personal data, and adds it as a regression test before the fix is written.

A separate integration suite runs real CSV files through the parser, this function and the import service against a test database. It lives in the import service's package and is not part of this module's tests, but it fails whenever the customer shape changes, which is one more reason to keep the returned objects exactly as specified.
