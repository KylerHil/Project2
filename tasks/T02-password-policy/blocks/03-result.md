## Result format

`checkPassword` returns an array of string codes. An empty array means the candidate satisfies the whole policy and may be used. A non-empty array lists every rule the candidate breaks, not just the first one. The password field in the front end shows all problems at once as a checklist, so users can fix several things in a single edit instead of discovering them one at a time.

Each code appears at most once in the array, even when the candidate breaks the same rule in several places. For example, a password that contains the username twice still produces a single `CONTAINS_USERNAME`. The array never contains anything other than the codes defined by the rules of the policy.

The codes are returned in alphabetical order, using ordinary string comparison of the code names. This is not a ranking of importance; it simply makes the output stable. The API returns the array to the front end unchanged, the audit log stores it as a string, and several snapshot tests in the front end compare it exactly. Before the order was fixed, small refactors that moved checks around produced noisy diffs in those snapshots and in the audit log, even though nothing about the policy had changed. Sorting at the end is the simplest way to guarantee the order, and implementations may check the rules in whatever order is most readable.

The function returns a new array on every call. Callers may modify the returned array, for example by appending a breach-check result in the reset flow, so it must not be shared between calls or stored at module level.

The return value does not include messages, severities, or a strength score. The front end owns the wording of each message and translates it into the six languages Ledgerly supports. The strength meter shown under the password field is a separate component with its own logic, and it does not influence whether a password is accepted.
