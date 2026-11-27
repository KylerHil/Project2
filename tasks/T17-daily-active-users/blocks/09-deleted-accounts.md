## Deleted accounts

Accounts whose `status` is `"deleted"` are still counted for the dates on which they were active. A person who used the app every day in March and deleted their account in April was a daily active user in March, and recomputing March's numbers in May must give the same result as computing them in March. If deleted accounts were dropped, historical DAU would slowly shrink every time the numbers were recomputed, which is exactly the kind of drifting metric the rewrite set out to eliminate.

In practice a deleted account cannot produce new events after deletion, because it can no longer log in. The only events from deleted accounts are those recorded before the deletion, and the function does not need to compare the event date with any deletion date; the account record does not even contain one. The rule is simply that `status` has no effect on counting.

This rule was confirmed with the privacy officer when the minimal-record policy was introduced. Counting an account in an aggregate number does not reveal anything about the person, the event export no longer contains any habit data for deleted accounts, and the DAU output contains only dates and counts. Keeping historical counts stable was judged more important than removing deleted accounts from aggregates that contain no personal data.

Product managers sometimes ask why last quarter's DAU does not match "the number of current accounts that were active last quarter". The answer is that DAU describes what happened on each day, not who is still a customer today. Questions about retention of current customers are answered by the retention report, which has its own rules and filters.

Tests include a deleted account with events on a date together with a regular account, and expect both to be counted for that date. Nothing in the function should look at `status`, apart from documentation that explains why it is ignored.
