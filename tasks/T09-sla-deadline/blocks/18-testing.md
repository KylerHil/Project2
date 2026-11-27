## Testing

The function is covered by unit tests written with the built-in `node:test` runner and `node:assert/strict`. Tests construct tickets and calendars directly as object literals, call `slaDeadline`, and compare the returned object with `assert.deepEqual`. No mocking is needed, because the function is pure and does not read the clock.

The test suite uses a fixed set of real calendar dates whose weekdays are known, so that each test reads naturally. For example, 2 March 2026 is a Monday and 6 March 2026 is a Friday, so a test can open a ticket on `"2026-03-06"` at minute 960 and expect the deadline to fall on the following Monday, `"2026-03-09"`, when the budget does not fit in the hour left on Friday.

The suite covers each part of the contract separately. Among other things, it tests the budget table for both plans, tickets opened before, during and after business hours, tickets opened at weekends, budgets that span several business days and weekends, deadlines that fall exactly at 17:00, the validation errors for opening minutes and dates, month and year boundaries, leap days, and the guarantee that inputs are not modified. Each test checks one behaviour, so a failing test points directly at the rule that was broken.

When a bug is found in production, the fix must come with a regression test that reproduces the original ticket and calendar. Regression tests are named after the ticket that reported the problem, which makes it easy to find the history of a rule.

Integration tests for the dashboard, the notifier, the report and the portal live in their own packages and use this function through its public export. They are not part of this module's test suite, but they will fail if the returned shape changes, which is one more reason to return exactly the `date` and `minute` fields and nothing else.
