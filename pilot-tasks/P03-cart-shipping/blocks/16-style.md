## Code style

The module is written in TypeScript with `strict` mode and all related compiler checks enabled, including `noUncheckedIndexedAccess`. Implementations must compile without errors, without `any`, and without type assertions or non-null assertions. It is compiled as an ES module and included in both the server and the browser bundles.

Prefer small, pure, module-private helper functions with descriptive names. A helper that computes the subtotal, one that computes a single code's contribution, one that combines the codes into the discount and one that works out the shipping charge make the main function short and easy for the commercial team to read. The module exports exactly the types and the function in the signature and nothing else.

Name every amount with a `Cents` suffix. Define the shipping rates and any other fixed numbers as named constants in `UPPER_SNAKE_CASE` at the top of the module, with a short comment saying who owns the value and where it comes from. Avoid magic numbers in the body of the code; a reviewer should never have to guess what `599` means.

Use integer arithmetic throughout. When a percentage has to be applied, compute it in a way that keeps the intermediate value exact for the sizes involved, and round once at the end with `Math.round`, which rounds exact halves of positive numbers upwards as the rounding rule requires. Do not round intermediate results, and do not convert amounts to dollars at any point.

Do not import third-party packages or Node.js built-in modules. Do not use classes; the shop's pricing code is written as plain functions operating on plain data. Prefer `const`, and use `for...of` loops or array methods such as `reduce`, whichever reads more clearly for each step.

Formatting follows the repository's Prettier configuration: two-space indentation, double quotes, semicolons, trailing commas and a line width of 100 characters. Comments explain why a rule exists rather than restate what the code does.
