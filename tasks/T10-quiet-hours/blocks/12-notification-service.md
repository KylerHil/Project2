## Notification service

The notification service is the main caller of `scheduleReminder`. Whenever an event is created, edited or imported, the event service publishes a change message. The notification service consumes that message, loads the event and the owner's preferences, calls the function, and stores the returned delivery time in its schedule table, replacing any previous delivery time for the same event.

Every five minutes, a worker in the notification service selects all reminders whose delivery time is at or before the current local minute of their user and that have not been sent yet. It builds the notification text from the stored event, sends a push message to each of the user's registered devices, and marks the reminder as sent. Reminders whose delivery time is in the past when they are stored, for example because of the creation time limit, are therefore sent by the next run of the worker.

The worker converts each user's current real time into a local minute using the user's time zone, so that delivery times stored as local minutes can be compared directly. When a user changes their time zone, for example while travelling, the notification service recomputes the stored reminders of that user by calling the function again with the converted events. That process is entirely outside this module; the function only ever sees local minutes.

The service also handles failures. If a push message cannot be delivered, it retries a few times with increasing delays and then gives up. Those retries do not change the stored delivery time and do not involve this function.

Because the stored delivery time is shown in the event editor ("Reminder at 14:10"), the value must be exactly the time at which the worker will pick the reminder up. That is why the function returns a single integer rather than a range or a description, and why the five-minute grid is part of the calculation rather than left to the worker.
