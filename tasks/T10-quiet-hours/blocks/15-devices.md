## Multiple devices

Many users have Tempo on more than one device: a phone, a tablet, and the web app open in a browser. Before this rewrite, each client scheduled reminders locally using its own copy of the calculation, and users regularly received the same reminder two or three times, sometimes a few minutes apart, because the copies rounded differently or disagreed about lead times for all-day events. The support team called this the "echo" problem, and it was the most common complaint for over a year.

The current design solves the problem by computing one delivery time on the server and sending one push message per device at that time. The phone and tablet apps no longer schedule reminders on their own. They still run `scheduleReminder` locally, but only to display the expected reminder time in the event editor while the user is typing, before the event is saved. Once the event is saved, the displayed time is replaced by the value stored by the notification service, which is computed by the same function from the same inputs and therefore always matches.

This is the reason the function must be identical everywhere it runs. The module is compiled once and shipped to the server, the web app and the phone apps in the same build, and its behaviour must not depend on the platform. It must not use platform-specific APIs, locale-dependent formatting, or any feature whose behaviour differs between JavaScript engines.

Grouping reminders into a single notification, for example "3 events in the next hour", is done by the notification service when several reminders for the same user fall into the same delivery batch. Grouping does not change any individual delivery time, and the function does not need to know whether a reminder will be grouped.

Per-device settings, such as muting reminders on a tablet, are applied by the notification service when it sends, and never affect the computed time.
