## Glossary

- **Event**: a single entry in a user's calendar, such as a meeting, a deadline or a birthday. Recurring series have already been expanded into individual events before they reach this function.
- **Timed event**: an event that starts at a specific minute, for example a meeting at 14:30.
- **All-day event**: an event that occupies a whole calendar day without a start time, for example a birthday or a public deadline. In the data, an all-day event's start is the midnight at the beginning of its day.
- **Reminder**: one push notification about one event. Tempo sends at most one reminder per event; the user cannot configure several reminders for the same event in the current version.
- **Lead time**: the number of minutes between a reminder and the start of its timed event, as configured by the user. A lead time of 15 means the reminder is meant for fifteen minutes before the event.
- **Delivery time**: the minute at which the notification service sends the reminder. It is the value returned by `scheduleReminder`.
- **Local minute**: Tempo's representation of a point in time, an integer count of minutes in the user's local wall-clock time. It is described in detail with the time representation.
- **Minute of the day**: the position of a local minute within its day, from 0 (midnight) to 1439 (23:59). It is the local minute modulo 1440.
- **Creation time**: the local minute at which the user created the event, or at which it was imported from another calendar. A reminder can never be delivered before the event existed.
- **Preferences**: the per-user reminder settings, consisting of a default lead time and optional lead times for particular kinds of events.
- **Notification service**: the backend service that stores delivery times and sends push notifications to the user's devices when those times arrive. It is the main caller of this function.
