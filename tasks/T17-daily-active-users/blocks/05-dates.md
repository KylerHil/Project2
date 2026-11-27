## Activity dates

Every event carries its activity date in the `date` field as a string of the form `"YYYY-MM-DD"`, for example `"2026-03-14"`. The ingestion pipeline converts the device's local timestamp to a UTC calendar date before storing the event, so the analytics service never deals with time zones, daylight saving changes, or timestamps. The DAU for `"2026-03-14"` means the number of distinct accounts with counted activity during that UTC day.

The function groups events by this string exactly as given. It does not parse the date into a `Date` object, shift it, or re-format it, and the keys of the result are the same strings that appeared in the events.

A small number of events arrive with a malformed date because of a bug in an old Android client that formatted dates using the device locale. Events whose `date` is not exactly four digits, a hyphen, two digits, a hyphen, and two digits must be skipped and do not count toward any date. Strings with a time part such as `"2026-03-14T08:00:00Z"`, strings with single-digit months or days such as `"2026-3-14"`, empty strings, and strings with extra spaces are all malformed. The function only checks this shape; it does not check whether the month and day form a real calendar date, because the ingestion pipeline already rejects impossible dates such as the thirtieth of February.

Dates are independent. An account that is active on two different dates counts once on each of them. There is no notion of a session that spans midnight; a person who opens the app at 23:55 UTC and logs a habit at 00:05 UTC produces activity on two dates and is counted on both if both events are counted.

The function does not restrict the range of dates. Whatever dates appear in the events are reported, whether they are in the past or, because of a wrong device clock, slightly in the future. Callers choose which events to pass in and which dates to display.
