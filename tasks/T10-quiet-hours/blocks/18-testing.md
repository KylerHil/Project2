## Testing

The function is covered by unit tests written with the built-in `node:test` runner and `node:assert/strict`. Tests build events and preferences as object literals, call `scheduleReminder`, and compare the returned number with `assert.equal`. No mocking is needed, because the function is pure.

To keep the tests readable, they use a small helper that turns a day number, an hour and a minute into a local minute, for example `at(9000, 14, 30)` for 14:30 on day 9000 since 2000-01-01. Expected results are written with the same helper, so a test reads like "a meeting at 14:30 with a 15-minute lead time is reminded at 14:15" rather than as a comparison of large integers.

The suite covers each rule separately. Among other things, it tests the choice between `leadByKind` and the default, including an explicit zero; lead times longer than a day; the evening-before rule for all-day events and the fact that it ignores the lead time; rounding down to the five-minute grid; the creation time limit and the fact that the creation time is not rounded; and the validation errors for the applicable lead time. Further tests check that the inputs are not modified and that invalid settings for other kinds are ignored.

Each test checks one behaviour, so that a failing test points directly at the rule that was broken. When a bug is reported by a user, the fix comes with a regression test that reproduces the user's event and preferences, with personal details removed.

The same test suite runs in the server build and in the mobile build, against the same compiled module. This is how the team makes sure that the phone apps' preview and the server's stored delivery time can never disagree, which was the original motivation for this rewrite. A failure in either build blocks the release of both.
