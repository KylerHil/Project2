## Counting distinct users

The value for each date is the number of distinct accounts that have at least one counted engaged event on that date. An account with one `session_start` and an account with two hundred events on the same date each contribute exactly one to that date's count. Event volume, session length, and the number of habits logged do not affect DAU at all.

Accounts are identified by `userId`, compared exactly as strings. Ids are case-sensitive: `"usr_A1"` and `"usr_a1"` are different accounts, and the function must not trim, lower-case, or otherwise normalize ids. The accounts service generates ids from a fixed alphabet, so in practice there is no whitespace or mixed case to worry about, but tests include ids that differ only in case to make sure no normalization happens.

Two events with identical fields are not deduplicated as events; the mobile client may legitimately send the same event twice, for instance after a retried upload. Because counting is by distinct account, duplicates have no effect on the result anyway, and no separate duplicate removal is needed.

The count is an integer. There is no sampling, estimation, or rounding anywhere in the function. Earlier designs considered a probabilistic counter to save memory on very large date ranges, but the data sizes involved are small enough that exact counting is cheap, and the growth team strongly prefers exact numbers that can be checked against raw events when someone questions a result.

The same account can be counted on many dates. There is no rule that limits an account to a single date or to a number of dates per week; weekly and monthly active user figures are computed by different functions with their own rules, and they are not derived by summing daily values. Summing the daily counts across a week will usually give a number much larger than the weekly active users, and that is expected.
