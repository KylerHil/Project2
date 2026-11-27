## Events from unknown accounts

Every counted event must belong to an account that appears in the `users` list. An event whose `userId` does not match the `id` of any user is ignored and does not count toward any date. It is not an error and must not cause the function to throw.

Unknown ids show up for a few ordinary reasons. The account export is taken a few minutes before the event export, so an account created in between can have events but no account record yet; it will be counted when that date is recomputed the next day. Some very old events refer to test accounts that were hard-deleted from the accounts service before the minimal-record policy existed. And the load-testing tool used by the mobile team sends synthetic events with made-up ids that are intentionally never registered as accounts, so that the analytics service filters them out without any special handling.

The function matches events to users only by id. It must not try to guess a match for an unknown id, for example by comparing prefixes or ignoring case. If an event's id has no exact match, the event is skipped.

A user record that has no events is fine and simply contributes nothing. The function should not add dates or zero counts because of users that were not active.

Because the `users` list can contain well over a hundred thousand records and the event list can contain a few million, matching should be done with a lookup structure such as a `Map` from id to user, built once per call, rather than searching the user list for every event. The order of either list must not change the result.

The data platform team monitors the share of events with unknown ids separately, using a different report. If that share goes above about half a percent for a day, someone investigates the export timing. That monitoring is not part of `dailyActiveUsers`, which never reports how many events it skipped.
