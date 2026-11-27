## Testing

The function is covered by unit tests written with the built-in Node.js test runner and the strict assertion module. Each test builds a small cart with a helper that fills in defaults, calls `cartTotal`, and compares the whole result object with the expected four amounts using deep equality. Comparing all four amounts, rather than only the total, catches mistakes that cancel each other out, such as a discount that is too large combined with a shipping charge that is also too large.

Tests use round, easily checked numbers where possible, such as unit prices of `1000` or `1250` cents, so that a reviewer from the commercial team can verify the expected figures with mental arithmetic. Where rounding is under test, the numbers are chosen to produce an exact half or a value just below or above one.

The suite covers empty carts, lines with quantity zero, free items, a single line, several lines, each kind of discount code, rounding of percent codes, several codes together, repeated codes with different capitalisation, the discount limit, both shipping methods, and the relationship between the four amounts. It also checks that the input cart is not modified, by passing a deeply frozen cart.

Tests do not mock anything. The function is pure, so a test needs nothing but a cart and the expected result. Tests do not depend on the current date or on the order in which they run.

When the commercial team changes a rule, they write the new expected figures for a handful of example carts in the ticket, and the developer turns those examples into tests before changing the implementation. When a customer service escalation reveals a bug, the developer reproduces the customer's cart, anonymised, as a failing test first. This practice has built up a set of realistic carts that the commercial team also uses to check proposed promotions before launching them.
