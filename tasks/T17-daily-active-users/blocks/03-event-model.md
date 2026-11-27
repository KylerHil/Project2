## Event data model

An `ActivityEvent` has three fields. The `userId` is the `id` of the account that produced the event. The `type` is one of five event types emitted by the current mobile clients. The `date` is the activity date as a string. Events do not have their own id in this module, because the event store's ids are dropped when events are exported to the analytics service; two events with the same fields are simply two events.

The five event types are:

- `session_start`: the app was brought to the foreground, either from a cold start or from the background.
- `screen_view`: the person navigated to a screen inside the app, such as the habit list, the statistics page, or settings.
- `habit_logged`: the person marked a habit as completed for the day, or undid a completion.
- `push_received`: the device received a push notification from Tidepool, whether or not it was ever opened.
- `app_backgrounded`: the app moved to the background, for example because the person switched to another app or locked the phone.

Mobile clients batch events and upload them when the device has a connection, so events for one account can arrive hours or days after they happened. The ingestion pipeline stamps each event with the activity date at which it happened, not the date at which it arrived, and the analytics service only ever looks at that activity date.

The event type list is closed for the current client versions. Older clients that sent event types which no longer exist are filtered out by the ingestion pipeline, and new event types are always added to this module explicitly in a reviewed change before clients start sending them. The `dailyActiveUsers` function can therefore rely on `type` being one of the five values above.

There is no payload on events in this module. Details such as which habit was logged or which screen was opened are stored elsewhere and are used by other reports. For DAU, only the account, the type, and the date matter.
