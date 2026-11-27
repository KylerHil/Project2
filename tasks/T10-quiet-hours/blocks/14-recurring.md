## Recurring events

Tempo supports recurring events, such as a weekly team meeting or a yearly birthday. A recurring series is stored once, with a recurrence rule, but `scheduleReminder` never sees the series or the rule. The event service expands each series into individual occurrences for the next sixty days, and each occurrence is passed to the function as an ordinary `CalendarEvent` with its own `startsAt`.

An occurrence has its own id, derived from the series id and the occurrence's date, for example `"ev_8c1f2a@2031-05-14"`. Its `kind` and `allDay` flag are copied from the series, and its `createdAt` is the creation time of the series. As a consequence, the creation time limit compares each occurrence with the moment the series was created, which is almost always far in the past for later occurrences, so the limit rarely affects them.

Exceptions to a series, such as a single meeting moved to another day, are expanded as edited occurrences with the moved start time. They are handled exactly like any other event. Cancelled occurrences are not passed to the function at all.

Because occurrences are independent, the function must not try to detect series or look for patterns in ids. Two occurrences of the same series with the same minute of the day may get different reminder times, for example when one of them is affected by the creation time limit and the other is not. That is correct and expected.

The expansion window of sixty days is a property of the event service. When the window moves forward each night, new occurrences are generated and the notification service calls the function for each of them, typically a few hundred thousand calls in a short batch shortly after midnight server time. This nightly batch is the largest single source of calls and the reason the function must be fast and free of side effects.
