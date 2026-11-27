## Testing approach

Tests use the built-in `node:test` runner and `node:assert/strict`, import the function and its types from the module under test, and use no third-party libraries. Lines and rate tables are written inline as literals, usually with a small helper that fills in default values for fields a test does not care about.

Every test freezes its arguments, including each line object, before calling the function, which verifies that the arguments are not modified. Every successful result is also checked for the relationships listed with the tax breakdown: the subtotal is the sum of the net amounts, the tax is the sum of the breakdown, the total is subtotal plus tax, all values are non-negative integers, and the breakdown's keys are the distinct tax codes in order of first appearance.

The rate table used by most tests contains `STD` at `2000` basis points, `RED` at `500` basis points and `ZERO` at `0`, matching Northbean's current settings. A few tests use a separate table with unusual rates to check rounding.

Tests are grouped by rule: line amounts and subtotal, tax codes and rates, rounding, breakdown and totals, validation, and empty invoices. Each group starts with a short comment naming its rule. Error tests use `assert.throws` with the expected error class and a regular expression for the SKU or tax code.

Test data uses invented SKUs in Northbean's format and round, easily checked prices wherever a test is not specifically about rounding, so that a reader can verify expected values in their head. Tests about rounding state the exact unrounded value in a comment next to the expected result.

When the accounting firm's reconciliation finds a difference, the invoice in question is reproduced as a test with invented SKUs but the same quantities, prices and codes, before any fix is made. The suite must stay deterministic and fast; it runs in well under a second.
