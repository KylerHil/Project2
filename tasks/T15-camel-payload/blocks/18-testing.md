## Testing approach

Tests use the built-in `node:test` runner and `node:assert/strict`, import the function from the module under test, and use no third-party libraries or fixtures on disk. Payloads are written inline as object literals.

Most tests compare the result with an expected value using `assert.deepEqual`. Where a test checks that a value is passed through by reference, it uses `assert.equal` on the specific value, which checks identity for objects. Where a test checks that the result is a new object or array, it uses `assert.notEqual` on the result and the input.

The input of every test is deeply frozen before the call. That catches accidental mutation in every test, not just in a dedicated one. Freezing does not affect the result, because the function must not freeze or modify anything.

Tests that check property order compare `Object.keys(result)` with an expected array, because deep equality ignores property order.

The suite is organised by rule: key conversion, unusual keys, values, arrays, objects that are not plain, collisions, and order. Each group starts with a short comment naming its rule. Within the key-conversion and unusual-key groups, cases are written as a table of input key and expected key, and each row is checked through a one-property payload, since the key-conversion helper is not exported.

Sample data uses invented bookings with obviously fictional names, references such as `FW-TEST-001`, and stations or ports that are real but unremarkable. No production data is ever copied into tests, not even in anonymised form, because booking payloads contain personal details that are easy to miss when anonymising.

When a bug is reported from the apps, the support team usually provides the booking-system field name involved. The fix starts with a test row for that field name, so that every past incident is represented in the suite.
