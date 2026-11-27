## Testing

The module is covered by unit tests written with `node:test` and `node:assert/strict`. Tests build workers and shifts directly, usually from a baseline with a few fields overridden, call `canAssignShift`, and compare `ok` and the sorted list of `reasons` with the expected values. Nothing is mocked, because the function is pure and reads neither the clock nor any service.

Times in tests are written with small helper expressions so that they can be read as days and hours, for example `day(2) + hour(7)` for 07:00 on the third day after the epoch, where `day(n)` is `n * 1440` and `hour(h)` is `h * 60`. Expected results are worked out by hand and written as literals, never computed with a copy of the implementation.

The suite covers:

- invalid candidates with an end before or equal to the start;
- role matches and mismatches, including workers with no roles;
- which existing shifts count, with shifts of other workers, open shifts, cancelled shifts and the stored version of an edited shift;
- overlaps of every shape, and unavailability periods of every shape;
- weekly totals at, below and above the limit, night shifts that cross into a new week, and limits of zero;
- combinations of several broken rules, checking that every reason is reported once;
- frozen inputs, to check that nothing is written.

When a manager reports a wrong result, a test reproducing the exact roster from the report is added before the fix, with the support ticket number in a comment. Some existing tests came from such reports, including one where an edited shift clashed with its own stored version, and one where a cancelled night shift still counted towards a worker's weekly total.

Tests must not depend on the current time or on the order in which they run, and each test builds its own data rather than sharing mutable fixtures.
