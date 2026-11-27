## Change history

- **v1.0**: Reminders were scheduled on the device by each mobile client, with a fixed lead time of 15 minutes for all events. All-day events were reminded at 23:45 the night before.
- **v1.1**: Added a configurable default lead time on the settings screen. The web app did not support reminders yet.
- **v1.2**: Added the all-day rule, with reminders at 18:00 on the evening before, after many complaints that a reminder fifteen minutes before an all-day event's midnight start was useless. The Android client applied the change one release later than the iOS client, which caused weeks of inconsistent behaviour.
- **v1.3**: Added per-kind lead times. The first implementation treated a per-kind value of zero as missing and fell back to the default, which was reported as a bug by users who wanted reminders at the start of meetings.
- **v2.0**: Moved reminder scheduling to the server, introduced the notification service and the five-minute delivery batches, and fixed the "echo" problem of duplicate reminders on several devices.
- **v2.1**: Introduced the creation time limit after the import service produced reminders dated years in the past for imported events, which confused the event editor preview.
- **v2.2**: Introduced validation of lead times with `RangeError`, after an old client saved a lead time of minus one day.
- **v3.0 (this version)**: Rewrote the calculation as a single pure function shared by the server, the web app and the phone apps, with a complete specification and test suite. Local minutes replaced millisecond timestamps throughout the module, removing every dependency on time zones.

Older versions remain in the repository history, but none of their code should be reused, because each of them contains at least one of the bugs listed above.
