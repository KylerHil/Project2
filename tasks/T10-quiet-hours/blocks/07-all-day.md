## All-day events

All-day events do not have a start time, so a lead time measured in minutes before the start is not meaningful for them. Early versions of Tempo applied the lead time to the midnight at the start of the day, and users with a fifteen-minute default received birthday reminders at 23:45 the night before, which they found useless. Since then, all-day events have had a fixed rule.

The reminder for an all-day event is at 18:00 on the evening before the event's day. Because an all-day event's `startsAt` is the midnight at the beginning of its day, the starting point is `startsAt - 360`: midnight minus six hours. For example, an all-day event on the day starting at local minute 1,440,000 has its starting point at 1,439,640, which is 18:00 on the previous day.

The lead time from the preferences is ignored for all-day events, whatever its value, and whether it comes from `defaultLeadMinutes` or from `leadByKind`. A user who sets a lead time of 1440 for deadlines still receives the reminder for an all-day deadline at 18:00 the evening before, not 24 hours before midnight. This has been confirmed with the product owner several times, because it surprises developers who are new to the code: the setting only affects timed events, and the settings screen explains this to users in a short note under the lead time field.

The evening-before starting point then goes through the same remaining rules as a timed event's starting point. It is already on the five-minute grid, since 18:00 is a whole hour, but it can still be affected by the creation time rule, for example when the user adds a birthday at 20:00 on the evening before it. There is no other special handling for all-day events; in particular, the kind of the event makes no difference to the rule.

An all-day event that spans several days is stored as one event per day by the event service, so each day gets its own reminder, each computed independently.
