## Editing and rescheduling

Users frequently move events. When an event's start, kind or all-day flag changes, the event service publishes a change message, and the notification service calls `scheduleReminder` again with the edited event. The new delivery time replaces the old one. If the reminder for the old version has already been sent, the notification service sends a new one for the edited version at the newly computed time, unless the user has turned off "remind again after changes" in the settings.

The `createdAt` field does not change when an event is edited. It always records when the event first appeared in Tempo. This matters for the creation time limit: if a user creates an event a week in advance and later moves it to an earlier time, the limit is still measured against the original creation time, not against the time of the edit. A reminder that falls between the creation time and the edit is therefore in the past when it is stored, and the notification service delivers it right away, which is the intended behaviour, since the user has just been looking at the event anyway.

Changes to preferences work in the same way. When the user changes a lead time on the settings screen, the notification service recomputes the delivery time of every future event of that user by calling the function with the updated preferences. Events whose reminders have already been sent are not recomputed.

Deleting an event removes its stored reminder without calling the function. Snoozing a reminder after it has been delivered is handled by the phone apps, which schedule a local notification on the device; snoozed reminders never pass through `scheduleReminder`.

None of these flows require any special input to the function. It always receives the current version of the event and the current preferences, and computes the delivery time from scratch, without knowing whether a previous delivery time existed.
