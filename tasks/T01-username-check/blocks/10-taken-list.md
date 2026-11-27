## The taken list

The `taken` argument is a read-only array of strings holding the usernames of existing accounts. The API layer loads it from the `accounts.username` column in a single query just before calling `checkUsername`. The function receives it as plain data and must treat it that way: it must not sort it, filter it in place, push to it, or keep a reference to it after returning.

Each entry is the username as stored in the database, which is the display form the member registered with. The list includes active, suspended and deactivated accounts. Deleted accounts are removed from the table after a ninety-day grace period and their names then disappear from the list, which is when a name becomes available again.

The list is not sorted and may contain entries in any order. It does not contain duplicates in practice, but the function should not depend on that. It may also contain legacy entries that would fail today's rules, such as two-letter names or names with spaces from the old forum. Those entries are real accounts and still count as existing names; the function must not skip them or treat them as errors. An empty list is valid and simply means no account exists yet, which is the situation in a fresh test environment.

The function only looks at the list when the candidate has passed every other rule. Because of this, the list can be large without slowing down the common case of a member who is still typing a name that is too short or contains a space. The list can contain a couple of hundred thousand entries in production.

In the rename flow, the caller removes the member's own current username from the list before calling the function. This lets a member make a small edit to their name, such as adding a digit, without the check comparing the new name against their own account. `checkUsername` does not need to know which flow it is called from and has no parameter for the current member.
