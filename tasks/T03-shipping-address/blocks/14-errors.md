## Error handling

`validateAddress` never throws for inputs that match the declared types. Every combination of string values is a valid address to check, including all empty strings, strings made only of whitespace, very long strings, and strings with characters from any script or with emoji. Each of these produces an array of validation errors, possibly empty, and never an exception.

The method argument is always one of the three declared methods. TypeScript checks every caller, and the marketplace import maps its own method names to these three before calling the function. The function does not need a fallback for unknown methods and should not add one.

Validation problems are ordinary results, not exceptions. An address with errors in every field is a normal input, and the function reports it through the returned array. The checkout API returns the errors with a 422 status code and the web shop displays them; the import job puts the order in the hold queue. Exceptions are reserved for real failures in the surrounding code, such as the database being unavailable when the order is saved.

Do not catch exceptions inside the function to turn them into an error code, and do not add generic codes such as `UNKNOWN` or `INVALID`. If a valid input can make the function throw, that is a bug, and the tests should be extended with that input before the bug is fixed.

The function does not validate types at runtime. If a caller passes `undefined` for a field, which TypeScript prevents, the behaviour is undefined. Defensive checks for such cases only make the code longer and hide mistakes in callers.

Regular expressions used by the function should be simple and anchored, without nested quantifiers. Address fields come from customers and marketplaces, and a carelessly written pattern could take a very long time on a crafted input of a few thousand characters, which would block a checkout worker for every other customer.
