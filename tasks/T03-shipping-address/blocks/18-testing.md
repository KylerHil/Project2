## Testing

`validateAddress` is covered by unit tests using Node's built-in test runner and `node:assert/strict`. Each test builds an address inline, usually by spreading a known-good address and overriding one or two fields, calls the function, and compares the whole result array with `assert.deepEqual`. Comparing the whole array checks the codes, the fields, the order and the absence of extra errors at the same time.

There is a known-good address for each supported country, and each one is tested with every method that is available there and expected to produce an empty array. From those, the tests change one field at a time to cover each rule: empty and whitespace-only values for every required field, values at and just over each length limit, valid and invalid postal codes for each country, region codes in various wrong forms, and phone numbers with too few digits, too many digits and forbidden characters.

Separate tests cover the combinations: several broken fields at once to check the field order, a field with two problems to check that only one error is reported, and unsupported countries to check that the dependent checks are skipped. One test passes a frozen address with untrimmed values and checks both that the function does not throw and that the object is unchanged afterwards.

Tests never use real customer addresses or phone numbers. Addresses use invented street names and the reserved fictional telephone range `555-01xx` where the format allows. When customer service reports a problem with a real order, the developer reproduces it with invented values of the same shape.

The suite runs in well under a second. Continuous integration runs it together with the type check on every pull request. A change to any rule must update the tests, this document and the customer service handbook page for the affected code in the same pull request.
