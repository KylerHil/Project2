## Creation time limit

A reminder can never be scheduled before the event was created. If the rounded starting point is earlier than the event's `createdAt`, the result is `createdAt` instead. If the rounded starting point is equal to or later than `createdAt`, it is kept unchanged. In code, this is the larger of the two values.

This situation is common. A user who creates a meeting at 14:05 for 14:15 with a lead time of 30 minutes would otherwise get a reminder time of 13:45, which is in the past. With this rule the reminder time becomes 14:05, the creation time, and the notification service delivers it right away. The same happens when the import service copies events that have already started, and when a user sets a long lead time, such as one week, for an event that is only two days away.

As described with the delivery grid, the creation time is not rounded. If the event was created at 14:07 and the rule applies, the result is 14:07, and the notification goes out in the 14:10 batch. Storing the exact creation time keeps the stored data honest about when the reminder became due.

The rule compares local minutes only. It does not matter whether the event was created on the same day as its reminder or weeks earlier, and the function does not look at the current time: it only compares the rounded starting point with the creation time stored in the event. If an event's `createdAt` is after its `startsAt`, which happens for events written up after the fact, the rule always applies and the creation time replaces the starting point.

The limit applies equally to timed and all-day events and to all kinds of event. Callers sometimes ask whether the limit should also consider when the user last edited the event. It should not: edits create a fresh calculation with the same `createdAt`, and the notification service cancels the old reminder.
