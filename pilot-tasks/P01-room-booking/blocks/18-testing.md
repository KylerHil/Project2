## Testing

The function is covered by unit tests that construct appointments directly and call `canBook`. Tests use the built-in Node.js test runner and the strict assertion module, and each test builds the smallest list of existing appointments that demonstrates one behaviour. A small factory function fills in default values so that each test only spells out the fields it cares about.

Tests do not mock anything, because the function is pure. There is no database, no clock and no network to replace, and a test that needs one is a sign that the implementation has picked up a dependency it should not have. Tests also pass frozen objects and frozen arrays, so that any attempt to mutate inputs fails loudly instead of silently corrupting data.

Tests cover different rooms, statuses, edits, and invalid candidates. Typical scenarios include an empty list, a candidate whose range is reversed, appointments in other rooms at the same time, cancelled and tentative appointments, an edited appointment that overlaps its own previous version, candidates on otherwise empty mornings, and candidates that plainly overlap existing appointments. Scenarios are written with round numbers such as `600-660` so that reviewers can check the expected result by reading the test.

In addition to the unit tests, the consistency report acts as a large-scale regression check. Every week it re-runs `canBook` for every stored appointment against all other stored appointments for the same site, treating each one as an edit of itself, and alerts when any stored appointment would now be refused. A non-zero count usually means that someone inserted data by hand, but it has also caught regressions in this function before release.

When fixing a bug, add a unit test that reproduces it before changing the implementation, and name the test after the behaviour rather than the ticket number. Tests must be deterministic and must not depend on the current date or on the order in which they run.
