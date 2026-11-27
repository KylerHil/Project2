## Code style for this module

The module is TypeScript compiled with `strict` enabled. Declare the types exactly as they appear in the signature and export them, together with the function, and nothing else. Do not use `any`, and do not use non-null assertions to silence the compiler when reading from `taxRates`; check the presence of the code explicitly and read the rate afterwards.

Keep the arithmetic in one small private helper that takes an amount in cents and a rate in basis points and returns the rounded tax in cents. Having the rounding in exactly one place makes it easy to review against the rounding rules and easy to test through the public function. The helper should use only integer operations: multiplication, addition and `Math.floor` on an exact quotient, or an equivalent formulation.

Use descriptive names that include units: `netCents`, `rateBp`, `taxCents`. Ledgerline's code base uses the `Cents` and `Bp` suffixes consistently, and reviewers ask for them because unit mix-ups between cents, euros, percentages and basis points have caused bugs in the past.

Use `const` by default and `let` only for accumulators. Prefer a plain `for...of` loop over the lines to `reduce` chains when several figures are accumulated at once; it is easier to read and keeps the order of validation obvious.

Build the `taxByCode` record as a plain object created with an object literal. Insert each code the first time it is met, so that insertion order follows first appearance without any later reordering.

Comments should explain decisions that the code does not make obvious, such as why rates are in basis points or why own-property checks are used for the tax code lookup. Do not restate what each line of code does. The function body should fit on one screen.
