## Purity and determinism

`scheduleReminder` is a pure function. Its result depends only on its two arguments, and calling it twice with equal arguments must return the same number. It must not read the current time, use random numbers, read environment variables, write logs, or access files, the network or the database. Everything it needs is passed in.

The function must not modify its arguments. The event object and the preferences object belong to the caller and are shared: the notification service loads a user's preferences once and passes the same object for every event of that user, and the web app keeps events in a client-side store that drives the calendar view. Writing a computed value into the event, or filling in missing keys of `leadByKind` with the default, would corrupt that shared state and cause hard-to-trace bugs in unrelated parts of the app.

Tests freeze both arguments with `Object.freeze`, including the nested `leadByKind` object, before calling the function. Any attempt to write to them fails in strict mode. An implementation that only reads its arguments is unaffected by the freezing.

The function must not keep state between calls. There must be no module-level caches keyed by event id or user, no counters, and no memoised results. Module-level constants that never change, such as the length of a day in minutes or the size of the delivery grid, are fine and are encouraged, as long as they are not modified at run time.

The phone apps run the same module offline to show the expected reminder time in the event editor, before the event is saved and before the server has computed anything. If the result depended on anything other than the arguments, for example the device clock, the time shown in the editor could differ from the time at which the reminder actually arrives, which is exactly the kind of inconsistency this rewrite is meant to remove.
