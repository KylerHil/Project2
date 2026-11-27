## Engaged event types

Only engaged events can make an account active on a date. The engaged event types are `session_start`, `screen_view`, and `habit_logged`. Each of them is produced by something the person deliberately did in the app: opening it, moving between screens, or logging a habit.

The other two event types, `push_received` and `app_backgrounded`, are passive and never make an account active, no matter how many of them an account has on a date. A push notification is delivered to every account that has reminders turned on, so counting it would make almost every account with notifications look active every day, even if the person never opens the app. An `app_backgrounded` event is usually paired with an earlier `session_start` on the same day, but on some Android devices the operating system wakes the app in the background and sends it to the background again without the person seeing anything, which produces this event on its own. Passive events are simply skipped when computing DAU; they do not cancel or reduce other activity.

The growth team discussed counting only `habit_logged`, which would measure people who actually used the core feature. That metric is useful and is reported separately as "daily loggers" by a different function. DAU is intentionally broader: someone who opens the app to look at their streak counts as active even if they log nothing that day.

The distinction matters in practice. On a normal weekday the event store contains roughly four times as many `push_received` events as `session_start` events. When the old SQL query accidentally included push events for two weeks in the previous year, DAU appeared to jump by more than sixty percent, and a planned experiment was almost declared a success because of it.

If the mobile team adds a new event type in the future, it must be classified as engaged or passive in a reviewed change to this module before clients start sending it.
