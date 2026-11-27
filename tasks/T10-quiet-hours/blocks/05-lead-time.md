## Choosing the lead time

Each user has reminder preferences, passed as a `ReminderPrefs` object. It has two fields:

- `defaultLeadMinutes`: the lead time used for any kind of event that has no specific setting.
- `leadByKind`: an object that may contain a lead time for `"meeting"`, `"deadline"` and `"birthday"`. Any of these keys may be missing.

The lead time for an event is the value in `leadByKind` for the event's kind, if that key is present, and `defaultLeadMinutes` otherwise. A value of `0` in `leadByKind` is a real setting that means "remind me exactly when the event starts", and it must be used rather than falling back to the default. Implementations must therefore check whether the key is present (or whether the value is `undefined`) and must not use a truthiness test such as `leadByKind[kind] || defaultLeadMinutes`, which would wrongly treat zero as missing.

For example, with `defaultLeadMinutes: 15` and `leadByKind: { deadline: 1440, meeting: 0 }`, a meeting uses a lead time of 0, a deadline uses 1440 (one day), and a birthday uses the default of 15.

The settings screen offers lead times from 0 minutes up to two weeks, in steps that the user picks from a list. Users may also type a custom value. The settings screen does not enforce any further rules, so the function receives whatever the user entered, subject to the checks described in the error handling rules.

The lead time only applies to timed events. All-day events have their own fixed reminder rule and ignore both `defaultLeadMinutes` and `leadByKind`, because "fifteen minutes before midnight" is never a useful moment to remind someone about a birthday. Even so, the lead time for an all-day event's kind is still validated, so that an invalid setting is reported consistently regardless of which event the user happens to look at first.
